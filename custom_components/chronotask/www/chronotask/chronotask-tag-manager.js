import { tagsToArray as _tagsToArray, makeTranslator, versionFromUrl } from './chronotask-common.js';

const CTTM_VERSION = versionFromUrl(import.meta.url);

try {
  console.info(
    `%c chronotask-tag-manager %c ${CTTM_VERSION} `,
    'background:#0b806a;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px;font-weight:600',
    'background:#e7fff9;color:#0b806a;border-radius:0 4px 4px 0;padding:2px 6px'
  );
} catch (_){}


// ---------------------------------------------------------------------------
// i18n: ogni card ha i propri testi; scelta della lingua e ripiego
// sull'inglese vengono dal modulo comune (chronotask-common.js).
// ---------------------------------------------------------------------------
const CT_STRINGS={
  it:{
    defaultTitle:'ChronoTask — Regole',
    enable:'Abilita', disable:'Disabilita',
    confirmDisableTag:(n,tag)=>`Disabilitare le ${n} regole con tag #${tag}?`,
    servicesUnavailable:'Servizi ChronoTask non disponibili. Riavvia Home Assistant e ricarica la pagina.',
    bulkError:'Errore durante il bulk del tag (vedi console).',
    toggleError:"Errore durante l'aggiornamento della regola (vedi console).",
    configureRulesEntity:'(configura rules_entity)',
    entityNotFound:'Entità rules_entity non trovata.',
    noRulesForTag:'Nessuna regola con questo tag.',
    untagged:'Senza tag', selectedRules:'Regole selezionate', noRules:'Nessuna regola.', confirmDisableRules:(n)=>`Disabilitare ${n} regole?`, tagsPick:'Tag da mostrare (vuoto = tutte le regole)', rulesPick:'Singole regole da mostrare', cardName:'ChronoTask Regole', cardDescription:'Tutte le regole, o solo alcuni tag o regole: attiva, disattiva e modifica',
    customSuffix:' (personalizzato)',
    upgradeForEditor:"Aggiorna Home Assistant per usare l'editor avanzato.",
    title:'Titolo', rulesEntityPlanner:'Entità regole (planner)', tag:'Tag',
  },
  en:{
    defaultTitle:'ChronoTask — Rules',
    enable:'Enable', disable:'Disable',
    confirmDisableTag:(n,tag)=>`Disable the ${n} rules tagged #${tag}?`,
    servicesUnavailable:'ChronoTask services not available. Restart Home Assistant and reload the page.',
    bulkError:'Error during tag bulk action (see console).',
    toggleError:'Error updating the rule (see console).',
    configureRulesEntity:'(configure rules_entity)',
    entityNotFound:'rules_entity entity not found.',
    noRulesForTag:'No rules with this tag.',
    untagged:'No tag', selectedRules:'Selected rules', noRules:'No rules.', confirmDisableRules:(n)=>`Disable ${n} rules?`, tagsPick:'Tags to show (empty = all rules)', rulesPick:'Single rules to show', cardName:'ChronoTask Rules', cardDescription:'All rules, or only some tags or rules: enable, disable and edit',
    customSuffix:' (custom)',
    upgradeForEditor:'Update Home Assistant to use the advanced editor.',
    title:'Title', rulesEntityPlanner:'Rules entity (planner)', tag:'Tag',
  },
  fr:{
    defaultTitle:'ChronoTask — Règles',
    enable:'Activer', disable:'Désactiver',
    confirmDisableTag:(n,tag)=>`Désactiver les ${n} règles avec le tag #${tag} ?`,
    servicesUnavailable:'Services ChronoTask non disponibles. Redémarrez Home Assistant et rechargez la page.',
    bulkError:"Erreur lors de l'action groupée sur le tag (voir la console).",
    toggleError:'Erreur lors de la mise à jour de la règle (voir la console).',
    configureRulesEntity:'(configurer rules_entity)',
    entityNotFound:'Entité rules_entity introuvable.',
    noRulesForTag:'Aucune règle avec ce tag.',
    untagged:'Sans tag', selectedRules:'Règles sélectionnées', noRules:'Aucune règle.', confirmDisableRules:(n)=>`Désactiver ${n} règles ?`, tagsPick:'Tags à afficher (vide = toutes les règles)', rulesPick:'Règles à afficher', cardName:'ChronoTask Règles', cardDescription:'Toutes les règles, ou seulement certains tags ou règles : activer, désactiver et modifier',
    customSuffix:' (personnalisé)',
    upgradeForEditor:"Mettez à jour Home Assistant pour utiliser l'éditeur avancé.",
    title:'Titre', rulesEntityPlanner:'Entité de règles (planificateur)', tag:'Tag',
  },
  de:{
    defaultTitle:'ChronoTask — Regeln',
    enable:'Aktivieren', disable:'Deaktivieren',
    confirmDisableTag:(n,tag)=>`Die ${n} Regeln mit Tag #${tag} deaktivieren?`,
    servicesUnavailable:'ChronoTask-Dienste nicht verfügbar. Home Assistant neu starten und Seite neu laden.',
    bulkError:'Fehler bei der Tag-Sammelaktion (siehe Konsole).',
    toggleError:'Fehler beim Aktualisieren der Regel (siehe Konsole).',
    configureRulesEntity:'(rules_entity konfigurieren)',
    entityNotFound:'rules_entity-Entität nicht gefunden.',
    noRulesForTag:'Keine Regeln mit diesem Tag.',
    untagged:'Ohne Tag', selectedRules:'Ausgewählte Regeln', noRules:'Keine Regeln.', confirmDisableRules:(n)=>`${n} Regeln deaktivieren?`, tagsPick:'Anzuzeigende Tags (leer = alle Regeln)', rulesPick:'Einzelne anzuzeigende Regeln', cardName:'ChronoTask Regeln', cardDescription:'Alle Regeln oder nur bestimmte Tags oder Regeln: aktivieren, deaktivieren und bearbeiten',
    customSuffix:' (benutzerdefiniert)',
    upgradeForEditor:'Home Assistant aktualisieren, um den erweiterten Editor zu nutzen.',
    title:'Titel', rulesEntityPlanner:'Regel-Entität (Planer)', tag:'Tag',
  },
  es:{
    defaultTitle:'ChronoTask — Reglas',
    enable:'Activar', disable:'Desactivar',
    confirmDisableTag:(n,tag)=>`¿Desactivar las ${n} reglas con la etiqueta #${tag}?`,
    servicesUnavailable:'Servicios de ChronoTask no disponibles. Reinicia Home Assistant y recarga la página.',
    bulkError:'Error durante la acción masiva de etiqueta (ver consola).',
    toggleError:'Error al actualizar la regla (ver consola).',
    configureRulesEntity:'(configura rules_entity)',
    entityNotFound:'No se encontró la entidad rules_entity.',
    noRulesForTag:'No hay reglas con esta etiqueta.',
    untagged:'Sin etiqueta', selectedRules:'Reglas seleccionadas', noRules:'No hay reglas.', confirmDisableRules:(n)=>`¿Desactivar ${n} reglas?`, tagsPick:'Etiquetas a mostrar (vacío = todas las reglas)', rulesPick:'Reglas concretas a mostrar', cardName:'ChronoTask Reglas', cardDescription:'Todas las reglas, o solo algunas etiquetas o reglas: activar, desactivar y editar',
    customSuffix:' (personalizado)',
    upgradeForEditor:'Actualiza Home Assistant para usar el editor avanzado.',
    title:'Título', rulesEntityPlanner:'Entidad de reglas (planificador)', tag:'Etiqueta',
  },
  zh:{
    defaultTitle:'ChronoTask — 规则',
    enable:'启用', disable:'禁用',
    confirmDisableTag:(n,tag)=>`确定要禁用带有标签 #${tag} 的 ${n} 条规则吗？`,
    servicesUnavailable:'ChronoTask 服务不可用。请重启 Home Assistant 并刷新页面。',
    bulkError:'批量标签操作出错（请查看控制台）。',
    toggleError:'更新规则时出错（请查看控制台）。',
    configureRulesEntity:'（配置 rules_entity）',
    entityNotFound:'未找到 rules_entity 实体。',
    noRulesForTag:'没有带此标签的规则。',
    untagged:'无标签', selectedRules:'所选规则', noRules:'没有规则。', confirmDisableRules:(n)=>`停用 ${n} 条规则？`, tagsPick:'要显示的标签（留空 = 所有规则）', rulesPick:'要显示的单条规则', cardName:'ChronoTask 规则', cardDescription:'所有规则，或仅部分标签或规则：启用、停用和编辑',
    customSuffix:'（自定义）',
    upgradeForEditor:'请更新 Home Assistant 以使用高级编辑器。',
    title:'标题', rulesEntityPlanner:'规则实体（计划器）', tag:'标签',
  },
};
const { lang: _ctLang, t: _ctT } = makeTranslator(CT_STRINGS);
function _weekdayNamesShort(lang){
  const base=new Date(Date.UTC(2020,10,2));
  const fmt=new Intl.DateTimeFormat(lang||'en',{weekday:'short'});
  return Array.from({length:7},(_,i)=>{ const d=new Date(base); d.setUTCDate(base.getUTCDate()+i); return fmt.format(d); });
}
function _fmtDay(d,hass){
  const n=Number(d);
  if(n<0||n>6) return '';
  const s=_weekdayNamesShort(_ctLang(hass))[n]||'';
  return s ? s.charAt(0).toUpperCase()+s.slice(1) : '';
}

function _uniqSorted(arr){
  return Array.from(new Set((arr||[]).filter(Boolean))).sort((a,b)=>String(a).localeCompare(String(b)));
}

class ChronoTaskTagManagerCard extends HTMLElement {
  static getConfigElement(){ return document.createElement('chronotask-tag-manager-editor'); }
  static getStubConfig(hass){
    let rules_entity;
    try{
      if(hass?.states){
        rules_entity = Object.keys(hass.states).find(eid=> eid.startsWith('sensor.') && hass.states[eid]?.attributes?.planner_id && Array.isArray(hass.states[eid]?.attributes?.rules));
      }
    }catch(_){}
    return { title:_ctT(hass,'defaultTitle'), ...(rules_entity?{rules_entity}:{}) };
  }

  constructor(){
    super();
    this._updateScheduled=false;
    this._optimistic=new Map();
  }

  setConfig(config){
    const cfg={...(config||{})};
    if(cfg.entity && !cfg.rules_entity) cfg.rules_entity=cfg.entity;
    if(!cfg.rules_entity) throw new Error('chronotask-tag-manager: serve rules_entity');
    // Filtri facoltativi: tags (uno o più) e/o rules (id). Senza filtri: tutte
    // le regole. "tag" (singolo) resta valido per le card create prima.
    this._config = Object.assign({ title:'' }, cfg);
    if(this._config.tag) this._config.tag = String(this._config.tag).trim().toLowerCase();
    this._lastRulesState = undefined;   // config nuova: il prossimo hass ridisegna
    if(!this.shadowRoot) this.attachShadow({mode:'open'});
    this._render();
  }

  set hass(hass){
    const prev=this._hass;
    this._hass=hass;
    if(this._editor) this._editor.hass=hass;
    // HA passa un hass nuovo a ogni cambio di stato di qualunque entità:
    // ridisegnare l'elenco ogni volta sostituirebbe le righe anche mentre le
    // si tocca, e il tocco andrebbe perso. Si ridisegna solo se cambia il
    // sensore delle regole, la lingua o la disponibilità dei servizi.
    const eid=this._config?.rules_entity;
    const st=eid ? hass?.states?.[eid] : undefined;
    const servicesOk=!!hass?.services?.chronotask;
    if(prev && st===this._lastRulesState && servicesOk===this._lastServicesOk && _ctLang(prev)===_ctLang(hass)) return;
    this._lastRulesState=st;
    this._lastServicesOk=servicesOk;
    this._scheduleUpdate();
  }

  getCardSize(){ return 3; }

  // Tocco su una regola: apre lo stesso dialog di modifica della card
  // settimanale, tramite un'istanza di quella card creata solo per il dialog
  // (non serve che la card settimanale sia presente nella vista).
  _openEditor(rule){
    const Weekly=customElements.get('chronotask-weekly-card');
    if(!Weekly||!this._hass) return;
    try{
      if(!this._editor) this._editor=document.createElement('chronotask-weekly-card');
      const pid=this._plannerId();
      this._editor.setConfig({ rules_entity:this._config.rules_entity, ...(pid?{planner_id:pid}:{}) });
      this._editor.hass=this._hass;
      this._editor.openRuleEditor(rule);
    }catch(err){
      console.error('ChronoTask: apertura del dialog di modifica fallita', err);
    }
  }

  _t(key,...args){ return _ctT(this._hass,key,...args); }

  _scheduleUpdate(){
    if(this._updateScheduled) return;
    this._updateScheduled=true;
    requestAnimationFrame(()=>{
      this._updateScheduled=false;
      this._update();
    });
  }

  _render(){
    const root=this.shadowRoot;
    root.innerHTML=`
      <style>
        :host{display:block}
        .wrap{padding:8px}
        .hdr{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
        .left{display:flex;align-items:center;gap:10px;min-width: 0;}
        .title{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
        .actions{display:flex;align-items:center;gap:8px;flex-shrink:0;}
        .chip{display:inline-flex;align-items:center;gap:6px;padding:2px 10px;border:1px solid var(--divider-color);border-radius:999px;font-size:12px;opacity:.9; user-select:none}
        .chip-btn{display:inline-flex;align-items:center;gap:6px;padding:2px 10px;border:2px solid var(--divider-color);border-radius:999px;font-size:12px;font-weight:600;opacity:.95; user-select:none; cursor:pointer; background:transparent; line-height:20px}
        .chip-btn:focus{outline:none; box-shadow:0 0 0 2px rgba(3,102,214,.25)}
        .chip-btn:hover{filter:brightness(1.03)}
        .chip-btn:active{transform:translateY(1px)}
        .chip-enable{border-color:#0b806a; color:#0b806a}
        .chip-disable{border-color:#ed1c24; color:#ed1c24}
        .btns{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
        .list{display:flex;flex-direction:column;gap:6px}
        .row{display:flex;align-items:center;gap:10px;padding:8px;border:1px solid var(--divider-color);border-radius:10px;background:var(--card-background-color)}
        .row.disabled{opacity:.55}
        .row.clickable{cursor:pointer}
        .row.clickable:hover{border-color:var(--primary-color)}
        .main{flex:1 1 auto;min-width:0}
        .name{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .meta{font-size:12px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
        .tag{font-size:11px;opacity:.85;border:1px solid var(--divider-color);border-radius:999px;padding:1px 8px}
        .empty{opacity:.7;font-size:12px;padding:8px}
        .group{display:flex;flex-direction:column;gap:6px}
        .group + .group{margin-top:12px}
        .ghdr{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
        .gcount{font-size:12px;opacity:.6;margin-left:6px}
        .warn{color:var(--error-color,#b00020); font-size:12px; opacity:.9; padding:6px 0;}
      </style>
      <ha-card>
        <div class="wrap">
          <div class="hdr">
            <div class="left">
              <div class="title" id="title"></div>
              <span class="chip" id="chip"></span>
            </div>
            <div class="actions">
              <button class="chip-btn chip-enable" id="btn_enable" type="button"></button>
              <button class="chip-btn chip-disable" id="btn_disable" type="button"></button>
            </div>
          </div>
          <div class="warn" id="warn" style="display:none"></div>
          <div class="list" id="list"></div>
        </div>
      </ha-card>
    `;

    this._els={
      title: root.getElementById('title'),
      chip: root.getElementById('chip'),
      list: root.getElementById('list'),
      btn_enable: root.getElementById('btn_enable'),
      btn_disable: root.getElementById('btn_disable'),
      warn: root.getElementById('warn'),
    };

    this._els.btn_enable.addEventListener('click', (e)=>{ e.preventDefault(); e.stopPropagation(); this._bulk(true); });
    this._els.btn_disable.addEventListener('click', (e)=>{ e.preventDefault(); e.stopPropagation(); this._bulk(false); });

    this._applyI18nStatic();
    this._scheduleUpdate();
  }

  _applyI18nStatic(){
    if(!this._els) return;
    if(this._els.btn_enable) this._els.btn_enable.textContent=this._t('enable');
    if(this._els.btn_disable) this._els.btn_disable.textContent=this._t('disable');
  }

  _getState(){
    const eid=this._config?.rules_entity;
    if(!eid || !this._hass?.states?.[eid]) return null;
    return this._hass.states[eid];
  }

  _plannerId(){
    const st=this._getState();
    return this._config.planner_id || st?.attributes?.planner_id;
  }

  _rules(){
    const st=this._getState();
    const rules = (st?.attributes?.rules)||[];
    return Array.isArray(rules) ? rules : [];
  }

  _sortRules(rules){
    return rules.slice().sort((a,b)=>{
      const da=Number(a.day); const db=Number(b.day);
      if(da!==db) return da-db;
      const sa=String(a.start||'').slice(0,5);
      const sb=String(b.start||'').slice(0,5);
      return sa.localeCompare(sb);
    });
  }

  _servicesAvailable(){
    const svc = this._hass?.services?.chronotask;
    return !!(svc && svc.update_rule && svc.enable_tag && svc.disable_tag);
  }

  // Tag da mostrare: "tags" (lista o testo con virgole) più il vecchio "tag".
  _cfgTags(){
    return [...new Set([..._tagsToArray(this._config.tags), ..._tagsToArray(this._config.tag)])];
  }

  _cfgRuleIds(){
    const r=this._config.rules;
    return (Array.isArray(r) ? r : (r ? [r] : [])).map(String);
  }

  // Gruppi da mostrare: uno per tag (una regola con più tag compare in ogni
  // suo gruppo, così ogni gruppo è completo) più, se servono, "Senza tag"
  // (vista di tutte le regole) o "Regole selezionate" (filtro per regole).
  _groups(rulesAll){
    const tags=this._cfgTags(); const ids=this._cfgRuleIds();
    const groups=[];
    const byTag=(t)=>rulesAll.filter(r=>_tagsToArray(r.tags).includes(t));
    if(!tags.length && !ids.length){
      for(const t of _uniqSorted(rulesAll.flatMap(r=>_tagsToArray(r.tags)))) groups.push({kind:'tag', tag:t, rules:byTag(t)});
      const untagged=rulesAll.filter(r=>!_tagsToArray(r.tags).length);
      if(untagged.length || !groups.length) groups.push({kind:'rules', label:this._t('untagged'), rules:untagged});
    } else {
      for(const t of tags) groups.push({kind:'tag', tag:t, rules:byTag(t)});
      if(ids.length) groups.push({kind:'rules', label:this._t('selectedRules'), rules:rulesAll.filter(r=>ids.includes(String(r?.id??r?.uid)))});
    }
    for(const g of groups) g.rules=this._sortRules(g.rules);
    return groups;
  }

  // Abilita/disabilita un gruppo: per un tag un'unica chiamata enable_tag /
  // disable_tag; per gli altri gruppi una chiamata update_rule per regola.
  async _bulkGroup(group, enable){
    if(!this._hass || !group) return;
    if(!this._servicesAvailable()){
      this._showWarn(this._t('servicesUnavailable'));
      return;
    }
    const active=group.rules.filter(r=>r?.enabled !== false).length;
    if(!enable){
      if(!active) return;
      const msg = group.kind==='tag' ? this._t('confirmDisableTag',active,group.tag) : this._t('confirmDisableRules',active);
      if(!confirm(msg)) return;
    }
    try{
      if(group.kind==='tag'){
        const pid=this._plannerId();
        const service = enable ? 'enable_tag' : 'disable_tag';
        await this._hass.callService('chronotask', service, pid ? { planner_id: pid, tag: group.tag } : { tag: group.tag });
      } else {
        for(const r of group.rules){
          if((r?.enabled !== false) !== enable) await this._toggleRule(r, enable);
        }
      }
    }catch(err){
      console.error('ChronoTask bulk error', err);
      this._showWarn(this._t('bulkError'));
    }
  }

  _bulk(enable){
    const groups=this._groups(this._rules());
    if(groups.length===1) this._bulkGroup(groups[0], enable);
  }

  async _toggleRule(rule, enabled){
    if(!this._hass) return;
    if(!this._servicesAvailable()){
      this._showWarn(this._t('servicesUnavailable'));
      return;
    }
    const pid=this._plannerId();
    const rid = rule?.id || rule?.uid;
    if(!rid) return;

    this._optimistic.set(String(rid), !!enabled);
    this._scheduleUpdate();

    const payload = pid ? { planner_id: pid, id: rid, enabled: !!enabled } : { id: rid, enabled: !!enabled };
    try{
      await this._hass.callService('chronotask', 'update_rule', payload);
    }catch(err){
      console.error('ChronoTask toggle rule error', err);
      this._showWarn(this._t('toggleError'));
      this._optimistic.delete(String(rid));
      this._scheduleUpdate();
    }
  }

  _showWarn(msg){
    if(!this._els?.warn) return;
    this._els.warn.style.display = msg ? 'block' : 'none';
    this._els.warn.textContent = msg || '';
  }

  _update(){
    if(!this._els || !this._config) return;
    this._applyI18nStatic();

    const st=this._getState();
    if(!st){
      this._els.title.textContent = (this._config.title || this._t('defaultTitle')) + ' — ' + this._t('configureRulesEntity');
      this._els.chip.style.display='none';
      this._els.list.innerHTML = '';
      const empty=document.createElement('div'); empty.className='empty'; empty.textContent=this._t('entityNotFound');
      this._els.list.appendChild(empty);
      return;
    }

    if(this._servicesAvailable()) this._showWarn('');

    const rulesAll=this._rules();
    for(const r of rulesAll){
      const rid = r?.id || r?.uid;
      if(!rid) continue;
      const key=String(rid);
      if(this._optimistic.has(key)){
        const opt=this._optimistic.get(key);
        const real=(r.enabled !== false);
        if(opt === real) this._optimistic.delete(key);
      }
    }

    const groups=this._groups(rulesAll);
    const single = groups.length===1;
    const g0 = groups[0];
    // Un solo gruppo (es. le card con un tag): aspetto di sempre, con chip e
    // pulsanti nell'intestazione. Più gruppi: intestazione per ogni gruppo.
    this._els.title.textContent = this._config.title
      || ((single && g0.kind==='tag' && this._cfgTags().length) ? `${this._t('tag')}: ${g0.tag}` : this._t('defaultTitle'));
    this._els.chip.style.display = single ? '' : 'none';
    this._els.chip.textContent = single ? (g0.kind==='tag' ? `#${g0.tag}` : g0.label) : '';
    this._els.btn_enable.style.display = single ? '' : 'none';
    this._els.btn_disable.style.display = single ? '' : 'none';

    const list=this._els.list;
    list.innerHTML='';
    for(const g of groups){
      const box=document.createElement('div'); box.className='group';
      if(!single){
        const hdr=document.createElement('div'); hdr.className='ghdr';
        const left=document.createElement('div');
        const chip=document.createElement('span'); chip.className='chip'; chip.textContent = g.kind==='tag' ? `#${g.tag}` : g.label;
        const count=document.createElement('span'); count.className='gcount'; count.textContent=String(g.rules.length);
        left.appendChild(chip); left.appendChild(count);
        const btns=document.createElement('div'); btns.className='btns';
        const en=document.createElement('button'); en.type='button'; en.className='chip-btn chip-enable'; en.textContent=this._t('enable');
        const dis=document.createElement('button'); dis.type='button'; dis.className='chip-btn chip-disable'; dis.textContent=this._t('disable');
        en.addEventListener('click',(e)=>{ e.preventDefault(); e.stopPropagation(); this._bulkGroup(g,true); });
        dis.addEventListener('click',(e)=>{ e.preventDefault(); e.stopPropagation(); this._bulkGroup(g,false); });
        btns.appendChild(en); btns.appendChild(dis);
        hdr.appendChild(left); hdr.appendChild(btns);
        box.appendChild(hdr);
      }
      if(!g.rules.length){
        const empty=document.createElement('div'); empty.className='empty';
        empty.textContent = g.kind==='tag' ? this._t('noRulesForTag') : this._t('noRules');
        box.appendChild(empty);
      }
      for(const r of g.rules) box.appendChild(this._buildRow(r));
      list.appendChild(box);
    }
  }

  _buildRow(r){
    const row=document.createElement('div');
    const rid = r?.id || r?.uid || '';
    const key=String(rid);
    const realEnabled = (r.enabled !== false);
    const isEnabled = this._optimistic.has(key) ? this._optimistic.get(key) : realEnabled;

    row.className='row clickable' + (isEnabled ? '' : ' disabled');
    // Il dialog si apre al frame successivo, a tocco concluso (come nella card
    // settimanale): aperto durante il clic, verrebbe chiuso dal clic stesso.
    row.addEventListener('click', ()=> requestAnimationFrame(()=> this._openEditor(r)));

    let sw;
    if(customElements.get('ha-switch')){
      sw=document.createElement('ha-switch');
      sw.checked = !!isEnabled;
    }else{
      sw=document.createElement('input');
      sw.type='checkbox';
      sw.checked = !!isEnabled;
    }
    sw.addEventListener('click', (ev)=>{ ev.stopPropagation(); });
    sw.addEventListener('change', (ev)=>{
      ev.stopPropagation();
      const next = (sw.checked !== undefined) ? sw.checked : (!!ev?.target?.checked);
      this._toggleRule(r, next);
    });

    const main=document.createElement('div');
    main.className='main';
    const name=document.createElement('div');
    name.className='name';
    name.textContent = (r.title || r.service || 'Action');
    const meta=document.createElement('div');
    meta.className='meta';
    const extraSlots = Array.isArray(r.slots) ? r.slots.length - 1 : 0;
    const timeSummary = `${_fmtDay(r.day,this._hass)} ${String(r.start||'').slice(0,5)}${r.end?(' → '+String(r.end).slice(0,5)):''}`
      + (extraSlots > 0 ? ` +${extraSlots}` : '');
    meta.textContent = `${timeSummary} • ${r.service||''}`;

    const tagsWrap=document.createElement('div');
    tagsWrap.className='tags';
    const tags=_tagsToArray(r.tags);
    for(const t of tags){
      const el=document.createElement('span'); el.className='tag'; el.textContent = t;
      tagsWrap.appendChild(el);
    }
    main.appendChild(name);
    main.appendChild(meta);
    if(tags.length) main.appendChild(tagsWrap);

    row.appendChild(sw);
    row.appendChild(main);
    return row;
  }

}

class ChronoTaskTagManagerEditor extends HTMLElement {
  constructor(){
    super();
    this._config={};
    this._rendered=false;
    this._dcTimer=null;
  }

  setConfig(config){
    const incoming=config||{};
    if(!this._rendered){
      this._config={...incoming};
      this._render();
      this._rendered=true;
      this._applyConfigToUI();
      return;
    }
    this._config={...this._config, ...incoming};
    this._applyConfigToUI();
  }

  set hass(hass){
    this._hass=hass;
    if(this._form) this._form.hass=hass;
    this._refreshTagSchema();
  }

  _t(key,...args){ return _ctT(this._hass,key,...args); }

  _emitConfigChanged(debounced=true){
    const fire=()=> this.dispatchEvent(new CustomEvent('config-changed',{ detail:{ config:this._config } }));
    if(!debounced){
      if(this._dcTimer){ clearTimeout(this._dcTimer); this._dcTimer=null; }
      fire();
      return;
    }
    if(this._dcTimer) clearTimeout(this._dcTimer);
    this._dcTimer=setTimeout(()=>{ this._dcTimer=null; fire(); },250);
  }

  _render(){
    if(!this.shadowRoot) this.attachShadow({mode:'open'});
    const root=this.shadowRoot;
    root.innerHTML='';

    if(!customElements.get('ha-form')){
      const d=document.createElement('div');
      d.innerHTML=this._t('upgradeForEditor');
      root.appendChild(d);
      return;
    }

    const wrap=document.createElement('div');
    this._baseSchema=[
      { name:'title', selector:{ text:{} }, label:this._t('title'), optional:true },
      { name:'rules_entity', selector:{ entity:{ domain:'sensor', integration:'chronotask' } }, label:this._t('rulesEntityPlanner'), optional:false },
    ];

    const form=document.createElement('ha-form');
    form.hass=this._hass;
    form.addEventListener('value-changed',(ev)=>{
      ev.stopPropagation();
      const detail=ev.detail.value||{};
      this._config = Object.assign({}, this._config, detail);
      // Il vecchio "tag" singolo è ora dentro "tags": niente doppioni
      delete this._config.tag;
      for(const k of ['tags','rules']) if(Array.isArray(this._config[k]) && !this._config[k].length) delete this._config[k];
      this._emitConfigChanged(true);
      if(detail.rules_entity !== undefined) this._refreshTagSchema();
    });

    wrap.appendChild(form);
    root.appendChild(wrap);
    this._form=form;
    this._refreshTagSchema();
  }

  _applyConfigToUI(){
    if(this._form){
      this._form.data = Object.assign({}, this._form.data||{}, this._config||{});
      this._refreshTagSchema();
    }
  }

  _collectTags(){
    if(!this._hass) return [];
    const eid = this._config.rules_entity || this._config.entity;
    if(!eid || !this._hass.states?.[eid]) return [];
    const rules = this._hass.states[eid]?.attributes?.rules;
    if(!Array.isArray(rules)) return [];
    const tags=[];
    for(const r of rules){
      for(const t of _tagsToArray(r?.tags)) tags.push(t);
    }
    return _uniqSorted(tags);
  }

  _collectRules(){
    if(!this._hass) return [];
    const eid = this._config.rules_entity || this._config.entity;
    const rules = eid ? this._hass.states?.[eid]?.attributes?.rules : null;
    return Array.isArray(rules) ? rules : [];
  }

  _refreshTagSchema(){
    if(!this._form) return;
    const curData = Object.assign({}, this._form.data||{}, this._config||{});
    // Card create prima: il tag singolo compare già selezionato in "tags"
    const curTags = [...new Set([..._tagsToArray(curData.tags), ..._tagsToArray(curData.tag)])];
    delete curData.tag;
    if(curTags.length) curData.tags = curTags;
    const tags = this._collectTags();
    const tagOptions = tags.map(t=>({ value:t, label:t }));
    for(const t of curTags) if(!tags.includes(t)) tagOptions.push({ value:t, label: t + this._t('customSuffix') });
    const ruleOptions = this._collectRules()
      .filter(r=>r?.id ?? r?.uid)
      .map(r=>({ value:String(r.id ?? r.uid), label:String(r.title || r.service || r.id) }))
      .sort((a,b)=>a.label.localeCompare(b.label));
    this._form.schema = [
      ...this._baseSchema,
      { name:'tags', selector:{ select:{ multiple:true, mode:'dropdown', custom_value:true, options: tagOptions } }, label:this._t('tagsPick'), optional:true },
      { name:'rules', selector:{ select:{ multiple:true, mode:'dropdown', options: ruleOptions } }, label:this._t('rulesPick'), optional:true },
    ];
    this._form.data = curData;
  }
}

if(!customElements.get('chronotask-tag-manager')) customElements.define('chronotask-tag-manager', ChronoTaskTagManagerCard);
if(!customElements.get('chronotask-tag-manager-editor')) customElements.define('chronotask-tag-manager-editor', ChronoTaskTagManagerEditor);

try{
  window.customCards=window.customCards||[];
  const already=window.customCards.some(c=>c?.type==='chronotask-tag-manager');
  if(!already){
    window.customCards.push({
      type:'chronotask-tag-manager',
      name:_ctT(null,'cardName'),
      description:_ctT(null,'cardDescription'),
      preview:true,
      documentationURL:'https://github.com/andker87/Home-Assistant-ChronoTask'
    });
  }
}catch(_){}
