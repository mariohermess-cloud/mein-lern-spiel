"""Netz als ONNX-Datei speichern (Gewichte halbe Genauigkeit)."""
import sys,numpy as np; from netz import *; import onnx; from onnx import helper as h, numpy_helper as nh, TensorProto as T
def raus(m,pfad,fp16=True):
    N=[];I=[];name={}; gew={}
    def init(n,a):
        a=np.asarray(a,np.float32)
        if fp16 and a.size>8: I.append(nh.from_array(a.astype(np.float16),n+'_h')); N.append(h.make_node('Cast',[n+'_h'],[n],to=T.FLOAT))
        else: I.append(nh.from_array(a,n))
        return n
    cons={}
    def eing(l): 
        t=l.input; t=t if isinstance(t,(list,tuple)) else [t]; return [name[id(x)] for x in t]
    bn={}   # Faltung -> folgende Normierung
    for l in m.layers:
        if isinstance(l,L.BatchNormalization): bn[id(l.input)]=l
    for l in m.layers:
        o=l.name
        if isinstance(l,L.InputLayer): name[id(l.output)]='bild'; continue
        e=eing(l)
        if isinstance(l,L.Conv2D):
            w=l.get_weights(); k=w[0]; b=w[1] if len(w)>1 else np.zeros(k.shape[3],np.float32); q=bn.get(id(l.output))
            if q is not None: g,be,mu,va=q.get_weights(); s=g/np.sqrt(va+q.epsilon); k=k*s; b=(b-mu)*s+be; name[id(q.output)]=o
            K=k.shape[0]; d=l.dilation_rate[0]; s=l.strides[0]; p=(K-1)*d if s==1 else K-s; a,z=p//2,p-p//2
            N.append(h.make_node('Conv',[e[0],init(o+'_w',k.transpose(3,2,0,1)),init(o+'_b',b)],[o],kernel_shape=[K,K],strides=[s,s],dilations=[d,d],pads=[a,a,z,z]))
        elif isinstance(l,L.BatchNormalization): continue
        elif isinstance(l,L.ReLU): N.append(h.make_node('Relu',e,[o]))
        elif isinstance(l,L.Add): N.append(h.make_node('Add',e,[o]))
        elif isinstance(l,L.Concatenate): N.append(h.make_node('Concat',e,[o],axis=1))
        elif isinstance(l,L.UpSampling2D): N.append(h.make_node('Resize',[e[0],'','mal2'],[o],mode='nearest',coordinate_transformation_mode='asymmetric',nearest_mode='floor'))
        else: raise Exception(l)
        name[id(l.output)]=o
    I.append(nh.from_array(np.array([1,1,2,2],np.float32),'mal2')); N.append(h.make_node('Sigmoid',['k'],['zeichen'])); N.append(h.make_node('Sigmoid',['a'],['art']))
    g=h.make_graph(N,'noten',[h.make_tensor_value_info('bild',T.FLOAT,[1,1,192,'w'])],[h.make_tensor_value_info('zeichen',T.FLOAT,None),h.make_tensor_value_info('art',T.FLOAT,None)],I)
    M=h.make_model(g,opset_imports=[h.make_opsetid('',17)]); M.ir_version=8; onnx.save(M,pfad)
if __name__=='__main__':
    m=netz(int(sys.argv[3]) if len(sys.argv)>3 else 16); m.load_weights(sys.argv[1]); raus(m,sys.argv[2])
    import onnxruntime as rt,os; s=rt.InferenceSession(sys.argv[2]); x=np.random.rand(1,192,416,1).astype(np.float32); k,a=m(x,training=False); K,A=s.run(None,{'bild':x.transpose(0,3,1,2)}); sg=lambda t:1/(1+np.exp(-np.asarray(t))); print('Unterschied',abs(sg(k).transpose(0,3,1,2)-K).max(),abs(sg(a).transpose(0,3,1,2)-A).max(),os.path.getsize(sys.argv[2])//1024,'KB')
