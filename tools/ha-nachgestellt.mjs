// Nachgestelltes Home Assistant für Prüfungen im Browser: ersetzt WebSocket, es geht nichts nach außen. Einsetzen mit page.addInitScript(haNachgestellt).
// window.HAM: rufe = alle call_service-Nachrichten, antwort(msg) = {response} oder {error}, verz = Wartezeit in ms, still = antwortet nicht, tot = Verbindung kommt nicht zustande.
export function haNachgestellt() {
  const H = window.HAM = { rufe: [], verz: 20, still: false, tot: false, name: 'Claude AI Task', antwort: () => ({ response: null }) };
  window.WebSocket = class {
    constructor(u) { this.u = u; setTimeout(() => { if (H.tot) { this.onerror && this.onerror({}); return; } this.ab({ type: 'auth_required', ha_version: '2027.1' }); }, 5); H.ws = this; }
    ab(o) { if (!this.zu && this.onmessage) this.onmessage({ data: JSON.stringify(o) }); }
    close() { if (this.zu) return; this.zu = true; setTimeout(() => this.onclose && this.onclose({}), 0); }
    send(s) { const m = JSON.parse(s), ok = r => setTimeout(() => this.ab({ id: m.id, type: 'result', success: true, result: r }), 5);
      if (m.type === 'auth') return void setTimeout(() => this.ab({ type: 'auth_ok' }), 5);
      if (m.type === 'auth/current_user') return ok({ name: 'Test', is_admin: true });
      if (m.type === 'get_states') return ok([{ entity_id: 'ai_task.test_eins', attributes: { friendly_name: H.name } }, { entity_id: 'ai_task.test_zwei', attributes: { friendly_name: 'Google AI Task' } }, { entity_id: 'todo.test', attributes: { friendly_name: 'Liste' } }]);
      if (m.type === 'get_services') return ok({ notify: {} });
      if (m.type === 'subscribe_entities') { ok(null); return void setTimeout(() => this.ab({ id: m.id, type: 'event', event: { a: {} } }), 8); }
      if (m.type === 'call_service') { H.rufe.push(m); if (H.still) return; const a = H.antwort(m); return void setTimeout(() => this.ab(a.error ? { id: m.id, type: 'result', success: false, error: a.error } : { id: m.id, type: 'result', success: true, result: { context: {}, response: a.response } }), H.verz); }
      ok(null); }
  };
}
export const KI_TEXT = { titel: 'Fero traut sich', geschichte: Array.from({ length: 6 }, (_, i) => `Das ist Absatz ${i + 1}. Fero lief durch den Wald und schaute sich alles genau an. „Komm mit“, rief er, und sein Freund kam gleich hinterher. Zusammen fanden sie einen Weg über den Bach.`).join('\n\n'), frage: 'Was hättest du an Feros Stelle gemacht?' };
