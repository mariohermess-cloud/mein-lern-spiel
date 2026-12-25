import os; os.environ['TF_CPP_MIN_LOG_LEVEL']='3'
import tensorflow as tf, numpy as np
from tensorflow.keras import layers as L
NK,NA=34,8
def netz(b=20):
    x=i=L.Input((None,None,1))
    def cb(x,c,s=1,k=3,d=1): return L.ReLU()(L.BatchNormalization(momentum=.98)(L.Conv2D(c,k,strides=s,dilation_rate=d,padding='same',use_bias=False)(x)))
    def rb(x,c,d=1): y=cb(x,c,d=d); y=L.BatchNormalization(momentum=.98)(L.Conv2D(c,3,padding='same',use_bias=False)(y)); return L.ReLU()(L.Add()([x,y]))
    a=cb(x,b,2,5); a=rb(a,b)                      # /2
    c=cb(a,b*2,2); c=rb(c,b*2)                    # /4
    d=cb(c,b*4,2); d=rb(d,b*4); d=rb(d,b*4)       # /8
    e=cb(d,b*5,2); e=rb(e,b*5); e=rb(e,b*5,2); e=rb(e,b*5,4)     # /16
    up=lambda t,z,c: cb(L.Add()([cb(L.UpSampling2D(2)(t),c,k=1),z]),c)
    d=up(e,d,b*4); c=up(d,c,b*2); a=up(c,a,b*2) if False else cb(L.Concatenate()([L.UpSampling2D(2)(c),a]),b*2)
    k=L.Conv2D(NK,1,bias_initializer=tf.keras.initializers.Constant(-4.6),name='k',dtype='float32')(a); t=L.Conv2D(NA,1,name='a',dtype='float32')(cb(a,b*2)); return tf.keras.Model(i,[k,t])
if __name__=='__main__':
    import time; m=netz(); print(m.count_params()); x=tf.random.normal((8,192,384,1)); o=tf.keras.optimizers.Adam()
    @tf.function(jit_compile=False)
    def s():
        with tf.GradientTape() as g: k,a=m(x,training=True); l=tf.reduce_mean(k**2)+tf.reduce_mean(a**2)
        o.apply_gradients(zip(g.gradient(l,m.trainable_variables),m.trainable_variables)); return l
    s(); t=time.time(); [s() for _ in range(5)]; print('s/Schritt',(time.time()-t)/5)
