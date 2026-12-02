import { tagsToArray as _tagsToArray, makeTranslator, versionFromUrl } from './chronotask-common.js';

const CTW_VERSION = versionFromUrl(import.meta.url);
try {
  console.info(
    `%c chronotask-weekly-card %c ${CTW_VERSION} `,
    'background:#0b806a;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px;font-weight:600',
    'background:#e7fff9;color:#0b806a;border-radius:0 4px 4px 0;padding:2px 6px'
  );
} catch (_){}
const _cssEscape=(s)=>{ try{ return (window.CSS&&CSS.escape)?CSS.escape(String(s)):String(s).replace(/[^a-zA-Z0-9_\-]/g,ch=>'\\'+ch);}catch(_){return String(s);} };
function _normalizeHex(hex,fallback='#5a8e62'){ if(!hex) return fallback; let h=String(hex).trim(); if(!h.startsWith('#')) h='#'+h; if(/^#([0-9a-fA-F]{6})$/.test(h)) return h.toLowerCase(); if(/^#([0-9a-fA-F]{3})$/.test(h)){ const r=h[1],g=h[2],b=h[3]; return (`#${r}${r}${g}${g}${b}${b}`).toLowerCase(); } return fallback||null; }
function _toHexFromAny(input,fallback='#5a8e62'){ if(!input) return _normalizeHex(fallback,fallback); const s=String(input).trim(); const direct=_normalizeHex(s,null); if(direct) return direct; try{ const ctx=(_toHexFromAny._ctx)||(()=>{ const c=document.createElement('canvas'); c.width=c.height=1; _toHexFromAny._ctx=c.getContext('2d'); return _toHexFromAny._ctx; })(); ctx.clearRect(0,0,1,1); ctx.fillStyle='#000'; ctx.fillStyle=s; const computed=ctx.fillStyle; if(/^#([0-9a-f]{6})$/i.test(computed)) return computed.toLowerCase(); const m=computed.match(/^rgba?\((\d+),(\d+),(\d+)/i); if(m){ const r=Math.max(0,Math.min(255,parseInt(m[1],10))); const g=Math.max(0,Math.min(255,parseInt(m[2],10))); const b=Math.max(0,Math.min(255,parseInt(m[3],10))); return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join(''); } }catch(_){ } return _normalizeHex(fallback,'#5a8e62'); }
function _hexToRgb(hex){ const h=_normalizeHex(hex); const m=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h); return m?{r:parseInt(m[1],16),g:parseInt(m[2],16),b:parseInt(m[3],16)}:{r:90,g:142,b:98}; }
function _relativeLuminance({r,g,b}){ const s=[r,g,b].map(v=>v/255).map(v=> v<=0.03928? v/12.92:Math.pow((v+0.055)/1.055,2.4)); return 0.2126*s[0]+0.7152*s[1]+0.0722*s[2]; }
function _idealTextColor(hex){ return _relativeLuminance(_hexToRgb(hex))>0.5?'#000':'#fff'; }
function _darkenHex(hex,amount=15){ const {r,g,b}=_hexToRgb(hex); const clamp=x=>Math.max(0,Math.min(255,x)); const rr=clamp(r-amount),gg=clamp(g-amount),bb=clamp(b-amount); const toH=v=>v.toString(16).padStart(2,'0'); return `#${toH(rr)}${toH(gg)}${toH(bb)}`; }

function _tagsToText(arr){
  const a=_tagsToArray(arr);
  return a.join(', ');
}

// ---------------------------------------------------------------------------
// i18n: lingua rilevata da hass.locale.language / hass.language, con
// fallback su inglese per qualunque lingua non tradotta (l'italiano resta
// disponibile solo per chi ha davvero HA in italiano). I nomi dei giorni
// nella griglia usano già Intl.DateTimeFormat (qualunque lingua HA supporti,
// non solo it/en); qui serve solo per il resto della UI della card.
// ---------------------------------------------------------------------------
const CT_STRINGS={
  it:{
    defaultTitle:'Programmazione settimanale (ricorrente)',
    enable:'Abilita', disable:'Disabilita',
    addRule:'+ Aggiungi regola', addSlot:'+ Aggiungi fascia',
    slotDays:'Giorni', presetWeekdays:'Lun–Ven', presetWeekend:'Weekend', presetAll:'Tutti', duplicateSlot:'Duplica', otherActions:'Altre azioni…', onlyDomainActions:(d)=>`← Solo azioni di ${d}`, endNextDay:'Giorno dopo', endPlusDays:(n)=>`+${n} giorni`, errSlotNoDays:'Ogni fascia deve avere almeno un giorno selezionato.', errRequiredFields:(l)=>`Campi obbligatori mancanti: ${l}`, errInvalidJson:(l)=>`JSON non valido nel campo: ${l}`, moreOptions:'Altre opzioni', boolYes:'Sì', boolNo:'No', notSet:'— non impostato —', jsonHint:'Formato JSON, es. {"type": "announce"}', durationHint:'Formato HH:MM:SS',
    confirmDisableAll:(n)=>`Disabilitare tutte le ${n} regole attive di questo planner?`,
    dialogNotAvailable:'Dialog avanzato non disponibile: aggiorna Home Assistant.',
    editRule:'Modifica regola', newRuleDup:'Nuova regola (duplica)', newRule:'Nuova regola',
    duplicate:'Duplica', delete:'Elimina',
    title:'Titolo', titlePlaceholder:'Es. Luci Soggiorno',
    labelColor:'Colore etichetta', labelIcon:'Icona',
    active:'Attiva',
    tagsLabel:'Tag (separati da virgole)', tagsPlaceholder:'es. luci, vacanza',
    entity:'Entità', entityPlaceholder:'es. light.soggiorno',
    timeSlots:'Fasce orarie',
    actionStart:'Action (inizio)', actionEnd:'Action (fine, opzionale)', action:'Action',
    cancel:'Annulla', save:'Salva',
    slotLabel:'Fascia', removeSlot:'Rimuovi fascia',
    startTime:'Ora inizio', endTimeOpt:'Ora fine (opz.)', endDay:'Giorno fine',
    sameAsStart:'(uguale a inizio)',
    selectIcon:'Seleziona icona (mdi)',
    selectService:'(seleziona servizio)',
    notInDomain:(s)=>`${s} (non nel dominio attuale)`,
    deleting:'Eliminando…',
    defaultColor:'Colore predefinito', hexOrName:'HEX o nome colore (es. red)',
    includeDomains:'Includi domini (autocomplete entità)', excludeDomains:'Escludi domini',
    entityCT:'Entità (ChronoTask)', startHour:'Ora inizio', endHour:'Ora fine',
    slotInterval:'Intervallo slot', min15:'15 min', min30:'30 min', min45:'45 min', h1:'1 h',
    configureRulesEntity:'(configura rules_entity)',
    warnNoStartService:'Seleziona un servizio di inizio.', warnNoValidSlots:'Aggiungi almeno una fascia oraria valida (giorno + ora inizio).',
    errIconPickerFallback:'ChronoTask: ha-icon-picker non disponibile, uso il campo semplice:',
    errActionSelectorInit:'ChronoTask: errore inizializzazione action selector:',
    errNoServiceToSave:'ChronoTask: nessun servizio disponibile per salvare la regola.',
    warnNoIdToDelete:'Nessun id/uid trovato per la regola; impossibile eliminare.',
    errDeleteFailed:'Delete fallito (chronotask.remove_rule):',
    errRenderActionFields:'ChronoTask: errore render campi action:',
  },
  en:{
    defaultTitle:'Weekly schedule (recurring)',
    enable:'Enable', disable:'Disable',
    addRule:'+ Add rule', addSlot:'+ Add slot',
    slotDays:'Days', presetWeekdays:'Mon–Fri', presetWeekend:'Weekend', presetAll:'All', duplicateSlot:'Duplicate', otherActions:'Other actions…', onlyDomainActions:(d)=>`← Only ${d} actions`, endNextDay:'Next day', endPlusDays:(n)=>`+${n} days`, errSlotNoDays:'Every slot needs at least one day selected.', errRequiredFields:(l)=>`Missing required fields: ${l}`, errInvalidJson:(l)=>`Invalid JSON in field: ${l}`, moreOptions:'More options', boolYes:'Yes', boolNo:'No', notSet:'— not set —', jsonHint:'JSON format, e.g. {"type": "announce"}', durationHint:'Format HH:MM:SS',
    confirmDisableAll:(n)=>`Disable all ${n} active rules in this planner?`,
    dialogNotAvailable:'Advanced dialog not available: please update Home Assistant.',
    editRule:'Edit rule', newRuleDup:'New rule (duplicate)', newRule:'New rule',
    duplicate:'Duplicate', delete:'Delete',
    title:'Title', titlePlaceholder:'e.g. Living room light',
    labelColor:'Label color', labelIcon:'Icon',
    active:'Active',
    tagsLabel:'Tags (comma-separated)', tagsPlaceholder:'e.g. lights, vacation',
    entity:'Entity', entityPlaceholder:'e.g. light.living_room',
    timeSlots:'Time slots',
    actionStart:'Action (start)', actionEnd:'Action (end, optional)', action:'Action',
    cancel:'Cancel', save:'Save',
    slotLabel:'Slot', removeSlot:'Remove slot',
    startTime:'Start time', endTimeOpt:'End time (opt.)', endDay:'End day',
    sameAsStart:'(same as start)',
    selectIcon:'Select icon (mdi)',
    selectService:'(select service)',
    notInDomain:(s)=>`${s} (not in current domain)`,
    deleting:'Deleting…',
    defaultColor:'Default color', hexOrName:'HEX or color name (e.g. red)',
    includeDomains:'Include domains (entity autocomplete)', excludeDomains:'Exclude domains',
    entityCT:'Entity (ChronoTask)', startHour:'Start hour', endHour:'End hour',
    slotInterval:'Slot interval', min15:'15 min', min30:'30 min', min45:'45 min', h1:'1 h',
    configureRulesEntity:'(configure rules_entity)',
    warnNoStartService:'Select a start service.', warnNoValidSlots:'Add at least one valid time slot (day + start time).',
    errIconPickerFallback:'ChronoTask: ha-icon-picker not available, using the plain field:',
    errActionSelectorInit:'ChronoTask: error initializing the action selector:',
    errNoServiceToSave:'ChronoTask: no service available to save the rule.',
    warnNoIdToDelete:'No id/uid found for this rule; cannot delete.',
    errDeleteFailed:'Delete failed (chronotask.remove_rule):',
    errRenderActionFields:'ChronoTask: error rendering action fields:',
  },
  fr:{
    defaultTitle:'Planning hebdomadaire (récurrent)',
    enable:'Activer', disable:'Désactiver',
    addRule:'+ Ajouter une règle', addSlot:'+ Ajouter un créneau',
    slotDays:'Jours', presetWeekdays:'Lun–Ven', presetWeekend:'Week-end', presetAll:'Tous', duplicateSlot:'Dupliquer', otherActions:'Autres actions…', onlyDomainActions:(d)=>`← Seulement les actions ${d}`, endNextDay:'Jour suivant', endPlusDays:(n)=>`+${n} jours`, errSlotNoDays:'Chaque créneau doit avoir au moins un jour sélectionné.', errRequiredFields:(l)=>`Champs obligatoires manquants : ${l}`, errInvalidJson:(l)=>`JSON non valide dans le champ : ${l}`, moreOptions:'Plus d\'options', boolYes:'Oui', boolNo:'Non', notSet:'— non défini —', jsonHint:'Format JSON, ex. {"type": "announce"}', durationHint:'Format HH:MM:SS',
    confirmDisableAll:(n)=>`Désactiver les ${n} règles actives de ce planificateur ?`,
    dialogNotAvailable:'Boîte de dialogue avancée non disponible : veuillez mettre à jour Home Assistant.',
    editRule:'Modifier la règle', newRuleDup:'Nouvelle règle (dupliquée)', newRule:'Nouvelle règle',
    duplicate:'Dupliquer', delete:'Supprimer',
    title:'Titre', titlePlaceholder:'ex. Lumière du salon',
    labelColor:"Couleur de l'étiquette", labelIcon:'Icône',
    active:'Actif',
    tagsLabel:'Étiquettes (séparées par des virgules)', tagsPlaceholder:'ex. lumières, vacances',
    entity:'Entité', entityPlaceholder:'ex. light.salon',
    timeSlots:'Créneaux horaires',
    actionStart:'Action (début)', actionEnd:'Action (fin, facultatif)', action:'Action',
    cancel:'Annuler', save:'Enregistrer',
    slotLabel:'Créneau', removeSlot:'Supprimer le créneau',
    startTime:'Heure de début', endTimeOpt:'Heure de fin (opt.)', endDay:'Jour de fin',
    sameAsStart:'(identique au début)',
    selectIcon:'Sélectionner une icône (mdi)',
    selectService:'(sélectionner un service)',
    notInDomain:(s)=>`${s} (hors du domaine actuel)`,
    deleting:'Suppression…',
    defaultColor:'Couleur par défaut', hexOrName:'Code HEX ou nom de couleur (ex. red)',
    includeDomains:'Inclure les domaines (autocomplétion des entités)', excludeDomains:'Exclure les domaines',
    entityCT:'Entité (ChronoTask)', startHour:'Heure de début', endHour:'Heure de fin',
    slotInterval:'Intervalle des créneaux', min15:'15 min', min30:'30 min', min45:'45 min', h1:'1 h',
    configureRulesEntity:'(configurer rules_entity)',
    warnNoStartService:'Sélectionnez un service de début.', warnNoValidSlots:'Ajoutez au moins un créneau horaire valide (jour + heure de début).',
    errIconPickerFallback:'ChronoTask : ha-icon-picker non disponible, utilisation du champ simple :',
    errActionSelectorInit:"ChronoTask : erreur d'initialisation du sélecteur d'action :",
    errNoServiceToSave:'ChronoTask : aucun service disponible pour enregistrer la règle.',
    warnNoIdToDelete:'Aucun id/uid trouvé pour cette règle ; suppression impossible.',
    errDeleteFailed:'Échec de la suppression (chronotask.remove_rule) :',
    errRenderActionFields:"ChronoTask : erreur lors de l'affichage des champs d'action :",
  },
  de:{
    defaultTitle:'Wochenplan (wiederkehrend)',
    enable:'Aktivieren', disable:'Deaktivieren',
    addRule:'+ Regel hinzufügen', addSlot:'+ Zeitfenster hinzufügen',
    slotDays:'Tage', presetWeekdays:'Mo–Fr', presetWeekend:'Wochenende', presetAll:'Alle', duplicateSlot:'Duplizieren', otherActions:'Weitere Aktionen…', onlyDomainActions:(d)=>`← Nur ${d}-Aktionen`, endNextDay:'Folgetag', endPlusDays:(n)=>`+${n} Tage`, errSlotNoDays:'Jedes Zeitfenster braucht mindestens einen ausgewählten Tag.', errRequiredFields:(l)=>`Fehlende Pflichtfelder: ${l}`, errInvalidJson:(l)=>`Ungültiges JSON im Feld: ${l}`, moreOptions:'Weitere Optionen', boolYes:'Ja', boolNo:'Nein', notSet:'— nicht gesetzt —', jsonHint:'JSON-Format, z. B. {"type": "announce"}', durationHint:'Format HH:MM:SS',
    confirmDisableAll:(n)=>`Alle ${n} aktiven Regeln dieses Planers deaktivieren?`,
    dialogNotAvailable:'Erweiterter Dialog nicht verfügbar: Bitte Home Assistant aktualisieren.',
    editRule:'Regel bearbeiten', newRuleDup:'Neue Regel (Duplikat)', newRule:'Neue Regel',
    duplicate:'Duplizieren', delete:'Löschen',
    title:'Titel', titlePlaceholder:'z. B. Wohnzimmerlicht',
    labelColor:'Beschriftungsfarbe', labelIcon:'Symbol',
    active:'Aktiv',
    tagsLabel:'Tags (durch Kommas getrennt)', tagsPlaceholder:'z. B. Licht, Urlaub',
    entity:'Entität', entityPlaceholder:'z. B. light.wohnzimmer',
    timeSlots:'Zeitfenster',
    actionStart:'Aktion (Start)', actionEnd:'Aktion (Ende, optional)', action:'Aktion',
    cancel:'Abbrechen', save:'Speichern',
    slotLabel:'Zeitfenster', removeSlot:'Zeitfenster entfernen',
    startTime:'Startzeit', endTimeOpt:'Endzeit (opt.)', endDay:'Endtag',
    sameAsStart:'(wie Start)',
    selectIcon:'Symbol auswählen (mdi)',
    selectService:'(Dienst auswählen)',
    notInDomain:(s)=>`${s} (nicht in aktueller Domain)`,
    deleting:'Wird gelöscht…',
    defaultColor:'Standardfarbe', hexOrName:'HEX-Code oder Farbname (z. B. red)',
    includeDomains:'Domains einschließen (Entitäts-Autovervollständigung)', excludeDomains:'Domains ausschließen',
    entityCT:'Entität (ChronoTask)', startHour:'Startzeit', endHour:'Endzeit',
    slotInterval:'Zeitfenster-Intervall', min15:'15 Min', min30:'30 Min', min45:'45 Min', h1:'1 Std',
    configureRulesEntity:'(rules_entity konfigurieren)',
    warnNoStartService:'Wähle einen Start-Dienst aus.', warnNoValidSlots:'Füge mindestens ein gültiges Zeitfenster hinzu (Tag + Startzeit).',
    errIconPickerFallback:'ChronoTask: ha-icon-picker nicht verfügbar, verwende das einfache Feld:',
    errActionSelectorInit:'ChronoTask: Fehler beim Initialisieren der Aktionsauswahl:',
    errNoServiceToSave:'ChronoTask: Kein Dienst verfügbar, um die Regel zu speichern.',
    warnNoIdToDelete:'Keine id/uid für diese Regel gefunden; Löschen nicht möglich.',
    errDeleteFailed:'Löschen fehlgeschlagen (chronotask.remove_rule):',
    errRenderActionFields:'ChronoTask: Fehler beim Rendern der Aktionsfelder:',
  },
  es:{
    defaultTitle:'Planificación semanal (recurrente)',
    enable:'Activar', disable:'Desactivar',
    addRule:'+ Añadir regla', addSlot:'+ Añadir franja',
    slotDays:'Días', presetWeekdays:'Lun–Vie', presetWeekend:'Fin de semana', presetAll:'Todos', duplicateSlot:'Duplicar', otherActions:'Otras acciones…', onlyDomainActions:(d)=>`← Solo acciones de ${d}`, endNextDay:'Día siguiente', endPlusDays:(n)=>`+${n} días`, errSlotNoDays:'Cada franja necesita al menos un día seleccionado.', errRequiredFields:(l)=>`Faltan campos obligatorios: ${l}`, errInvalidJson:(l)=>`JSON no válido en el campo: ${l}`, moreOptions:'Más opciones', boolYes:'Sí', boolNo:'No', notSet:'— sin definir —', jsonHint:'Formato JSON, p. ej. {"type": "announce"}', durationHint:'Formato HH:MM:SS',
    confirmDisableAll:(n)=>`¿Desactivar las ${n} reglas activas de este planificador?`,
    dialogNotAvailable:'Diálogo avanzado no disponible: actualiza Home Assistant.',
    editRule:'Editar regla', newRuleDup:'Nueva regla (duplicada)', newRule:'Nueva regla',
    duplicate:'Duplicar', delete:'Eliminar',
    title:'Título', titlePlaceholder:'ej. Luz del salón',
    labelColor:'Color de etiqueta', labelIcon:'Icono',
    active:'Activa',
    tagsLabel:'Etiquetas (separadas por comas)', tagsPlaceholder:'ej. luces, vacaciones',
    entity:'Entidad', entityPlaceholder:'ej. light.salon',
    timeSlots:'Franjas horarias',
    actionStart:'Acción (inicio)', actionEnd:'Acción (fin, opcional)', action:'Acción',
    cancel:'Cancelar', save:'Guardar',
    slotLabel:'Franja', removeSlot:'Eliminar franja',
    startTime:'Hora de inicio', endTimeOpt:'Hora de fin (opc.)', endDay:'Día de fin',
    sameAsStart:'(igual que el inicio)',
    selectIcon:'Seleccionar icono (mdi)',
    selectService:'(seleccionar servicio)',
    notInDomain:(s)=>`${s} (no está en el dominio actual)`,
    deleting:'Eliminando…',
    defaultColor:'Color predeterminado', hexOrName:'Código HEX o nombre de color (ej. red)',
    includeDomains:'Incluir dominios (autocompletar entidades)', excludeDomains:'Excluir dominios',
    entityCT:'Entidad (ChronoTask)', startHour:'Hora de inicio', endHour:'Hora de fin',
    slotInterval:'Intervalo de franja', min15:'15 min', min30:'30 min', min45:'45 min', h1:'1 h',
    configureRulesEntity:'(configura rules_entity)',
    warnNoStartService:'Selecciona un servicio de inicio.', warnNoValidSlots:'Añade al menos una franja horaria válida (día + hora de inicio).',
    errIconPickerFallback:'ChronoTask: ha-icon-picker no disponible, se usa el campo simple:',
    errActionSelectorInit:'ChronoTask: error al inicializar el selector de acción:',
    errNoServiceToSave:'ChronoTask: no hay ningún servicio disponible para guardar la regla.',
    warnNoIdToDelete:'No se encontró id/uid para esta regla; no se puede eliminar.',
    errDeleteFailed:'Error al eliminar (chronotask.remove_rule):',
    errRenderActionFields:'ChronoTask: error al renderizar los campos de acción:',
  },
  zh:{
    defaultTitle:'每周计划（循环）',
    enable:'启用', disable:'禁用',
    addRule:'+ 添加规则', addSlot:'+ 添加时段',
    slotDays:'星期', presetWeekdays:'周一至周五', presetWeekend:'周末', presetAll:'全部', duplicateSlot:'复制', otherActions:'其他操作…', onlyDomainActions:(d)=>`← 仅 ${d} 操作`, endNextDay:'次日', endPlusDays:(n)=>`+${n} 天`, errSlotNoDays:'每个时段至少需要选择一天。', errRequiredFields:(l)=>`缺少必填字段：${l}`, errInvalidJson:(l)=>`字段中的 JSON 无效：${l}`, moreOptions:'更多选项', boolYes:'是', boolNo:'否', notSet:'— 未设置 —', jsonHint:'JSON 格式，例如 {"type": "announce"}', durationHint:'格式 HH:MM:SS',
    confirmDisableAll:(n)=>`确定要禁用此计划器中所有 ${n} 条已启用的规则吗？`,
    dialogNotAvailable:'高级对话框不可用：请更新 Home Assistant。',
    editRule:'编辑规则', newRuleDup:'新规则（复制）', newRule:'新规则',
    duplicate:'复制', delete:'删除',
    title:'标题', titlePlaceholder:'例如：客厅灯',
    labelColor:'标签颜色', labelIcon:'图标',
    active:'启用',
    tagsLabel:'标签（用逗号分隔）', tagsPlaceholder:'例如：灯光, 假期',
    entity:'实体', entityPlaceholder:'例如：light.living_room',
    timeSlots:'时段',
    actionStart:'动作（开始）', actionEnd:'动作（结束，可选）', action:'动作',
    cancel:'取消', save:'保存',
    slotLabel:'时段', removeSlot:'移除时段',
    startTime:'开始时间', endTimeOpt:'结束时间（可选）', endDay:'结束日',
    sameAsStart:'（与开始相同）',
    selectIcon:'选择图标（mdi）',
    selectService:'（选择服务）',
    notInDomain:(s)=>`${s}（不在当前域中）`,
    deleting:'正在删除…',
    defaultColor:'默认颜色', hexOrName:'HEX 或颜色名称（例如 red）',
    includeDomains:'包含域（实体自动补全）', excludeDomains:'排除域',
    entityCT:'实体（ChronoTask）', startHour:'开始时间', endHour:'结束时间',
    slotInterval:'时段间隔', min15:'15 分钟', min30:'30 分钟', min45:'45 分钟', h1:'1 小时',
    configureRulesEntity:'（配置 rules_entity）',
    warnNoStartService:'请选择一个开始服务。', warnNoValidSlots:'请至少添加一个有效的时段（星期 + 开始时间）。',
    errIconPickerFallback:'ChronoTask：ha-icon-picker 不可用，使用简单输入框：',
    errActionSelectorInit:'ChronoTask：初始化动作选择器时出错：',
    errNoServiceToSave:'ChronoTask：没有可用的服务来保存规则。',
    warnNoIdToDelete:'未找到该规则的 id/uid；无法删除。',
    errDeleteFailed:'删除失败（chronotask.remove_rule）：',
    errRenderActionFields:'ChronoTask：渲染动作字段时出错：',
  },
};
const { lang: _ctLang, t: _ctT } = makeTranslator(CT_STRINGS);

class ChronoTaskWeeklyCard extends HTMLElement{
  static getConfigElement(){ return document.createElement('chronotask-weekly-card-editor'); }
  static getStubConfig(hass){ let rules_entity; try{ if(hass?.states){ rules_entity=Object.keys(hass.states).find(eid=> eid.startsWith('sensor.') && hass.states[eid]?.attributes?.planner_id); } }catch(_){} return { title:_ctT(hass,'defaultTitle'), start_hour:'06:00', end_hour:'22:00', slot_minutes:60, ...(rules_entity?{rules_entity}:{}) }; }

  constructor(){
    super();
    this._pendingEdits=new Map();
    this._pendingTTL=4000;
    this._pendingUpdateTTL=60000;
    this._activeDialog=null;
    this._updateScheduled=false;
    this._onWinResize=()=>{ this._rebuildOverlayColumns(); };
  }

  setConfig(config){
    const cfg={...(config||{})};
    if(cfg.entity && !cfg.rules_entity) cfg.rules_entity=cfg.entity;
    this._config=Object.assign(
      { rules_entity:undefined, planner_id:undefined, planner_name:undefined, start_hour:'06:00', end_hour:'22:00', slot_minutes:60, locale:undefined, title:undefined, default_color:'#5a8e62', entity_include_domains:undefined, entity_exclude_domains:undefined },
      cfg
    );
    this._config.default_color=_toHexFromAny(this._config.default_color||'#5a8e62','#5a8e62');

    if(!this.shadowRoot) this.attachShadow({mode:'open'});
    this._ensureLayout();
    this._els.title.textContent=this._config.title||this._t('defaultTitle');
    this._scheduleUpdate();
  }

  getCardSize(){ return 8; }

  _t(key,...args){ return _ctT(this._hass,key,...args); }

  set hass(hass){
    this._hass=hass;
    this._rulesEntityId=this._resolveRulesEntity(hass)||this._rulesEntityId||this._config.rules_entity;
    this._scheduleUpdate();
  }

  connectedCallback(){ try{ window.addEventListener('resize', this._onWinResize);}catch(_){ } }
  disconnectedCallback(){ try{ window.removeEventListener('resize', this._onWinResize);}catch(_){ } try{ if(this._ro) this._ro.disconnect(); }catch(_){ } }

  _scheduleUpdate(){ if(this._updateScheduled) return; this._updateScheduled=true; requestAnimationFrame(()=>{ this._updateScheduled=false; this._update(); }); }

_ensureLayout(){
  if(this._layoutReady) return;
  const root=this.shadowRoot;
  root.innerHTML=`
  <style>
    :host{ display:block }

    /* ✅ container per container-queries */
    .wrap{
      padding:8px;
      container-type: inline-size;
    }

    /* Header a 3 colonne */
    .hdr{
      display:grid;
      grid-template-columns: 1fr auto 1fr;
      align-items:center;
      gap:8px;
      margin-bottom:8px;
    }
    .hdr-left{ justify-self:start; min-width:0; }
    .hdr-center{ justify-self:center; }
    .hdr-right{ justify-self:end; display:flex; gap:8px; align-items:center; }

    /* Chip buttons */
    .chip-btn{
      display:inline-flex;
      align-items:center;
      gap:6px;
      padding:2px 10px;
      border:2px solid var(--divider-color);
      border-radius:999px;
      font-size:12px;
      font-weight:600;
      opacity:.95;
      user-select:none;
      cursor:pointer;
      background:transparent;
      line-height:20px;
    }
    .chip-btn:hover{ filter:brightness(1.03); }
    .chip-btn:active{ transform:translateY(1px); }
    .chip-enable{ border-color:#0b806a; color:#0b806a; }
    .chip-disable{ border-color:#ed1c24; color:#ed1c24; } /* tuo rosso */

    .title{font-weight:600}
    .btn{background:var(--primary-color);color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer}

    /* Stage / scroll */
    .stage{
      position: relative;
      overflow-x: auto;
      overflow-y: visible;
      -webkit-overflow-scrolling: touch;
    }
    .stage::-webkit-scrollbar{ height: 8px; }
    .stage::-webkit-scrollbar-thumb{
      background: rgba(0,0,0,.25);
      border-radius: 10px;
    }

    /* ✅ GRID: colonna orari ridimensionata (equilibrata) */
    .grid{
      display:grid;
      grid-template-columns: minmax(84px, 9ch) repeat(7,1fr);
      border:1px solid var(--divider-color);
      position:relative;
      z-index:0;
      overflow:visible;
      min-width:680px;
    }

    .cell{border-left:1px solid var(--divider-color);border-top:1px solid var(--divider-color);height:40px;position:relative;overflow:visible}
    .day{padding:6px;font-weight:600;text-align:center;background:var(--secondary-background-color);text-transform:capitalize;white-space:nowrap}
    .time{padding:4px;font-size:12px;white-space:nowrap}

    .events-overlay{position:absolute;inset:0;pointer-events:none;z-index:2}
    .daycol{position:absolute;top:0;bottom:0;left:0;right:0;pointer-events:none}

    .rule{
      position:absolute;
      left:4px;
      right:4px;
      border-radius:6px;
      padding:4px 6px;
      font-size:12px;
      color:#fff;
      background:#5a8e62;
      border:1px solid #3d6a46;
      cursor:pointer;
      opacity:.98;
      box-sizing:border-box;
      display:flex;
      align-items:center;
      gap:6px;
      pointer-events:auto;
      z-index:3;
    }
    .rule.temp{opacity:.7}
    .rule.disabled{
      opacity:.62;
      filter:saturate(.7);
      background-image:repeating-linear-gradient(45deg,
        rgba(255,255,255,.18) 0,
        rgba(255,255,255,.18) 6px,
        rgba(0,0,0,0) 6px,
        rgba(0,0,0,0) 12px
      );
    }
    .rule ha-icon{--mdc-icon-size:16px}

    /* ✅ testo regola sempre “ellissabile” */
    .rule span{
      min-width:0;
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
      flex:1 1 auto;
    }
    .day{ overflow:hidden; text-overflow:ellipsis; }

    .section{margin-top:12px;padding-top:12px;border-top:1px solid var(--divider-color)}
    .section-title{font-weight:600;margin-bottom:6px}

    /* Tutta la compattazione sotto si basa sulla dimensione REALE della card
       (container query su .wrap, non sul viewport del browser): fondamentale
       quando la card vive dentro un contenitore che la rimpicciolisce
       indipendentemente dalla finestra. I nomi dei giorni vengono anche
       riscritti in JS (breve/estremamente breve) da un ResizeObserver, perché
       un puro troncamento CSS di "mercoledì" resta illeggibile sotto una certa
       larghezza di colonna. */
    @container (max-width: 480px){
      .hdr{ grid-template-columns: 1fr auto; row-gap:8px; }
      .hdr-left{ grid-column: 1 / -1; }
      .hdr-center{ justify-self:start; }
      .hdr-right{ justify-self:end; }

      .wrap{ padding: 6px; }
      .grid{ min-width: 0; grid-template-columns: minmax(72px, 8ch) repeat(7, 1fr); }
      .cell{ height: 36px; }
      .time{ font-size: 11px; padding: 3px; }
      .day{ font-size: 11px; padding: 5px; }

      .rule{
        padding:2px 4px;
        font-size:11px;
        gap:4px;
      }
      /* Priorità testo su card stretta */
      .rule ha-icon{ display:none; }
    }

    @container (max-width: 340px){
      .grid{ grid-template-columns: minmax(52px, 6ch) repeat(7, 1fr); }
      .cell{ height: 30px; }
      .time{ font-size: 10px; padding: 2px; }
      .day{ font-size: 10px; padding: 3px; }
      .rule{ font-size:10px; padding:1px 3px; }
    }

  </style>

  <ha-card>
    <div class="wrap">
      <div class="hdr">
        <div class="hdr-left">
          <div class="title" id="title"></div>
        </div>
        <div class="hdr-center">
          <button class="btn" id="btn_add"></button>
        </div>
        <div class="hdr-right">
          <button class="chip-btn chip-enable" id="btn_enable_all" type="button"></button>
          <button class="chip-btn chip-disable" id="btn_disable_all" type="button"></button>
        </div>
      </div>

      <div class="stage" id="stage">
        <div class="grid" id="grid"></div>
        <div class="events-overlay" id="overlay"></div>
      </div>
    </div>
  </ha-card>`;

  this._els={
    title:root.getElementById('title'),
    grid:root.getElementById('grid'),
    overlay:root.getElementById('overlay'),
    btn_add:root.getElementById('btn_add'),
    stage:root.getElementById('stage'),
    btn_enable_all: root.getElementById('btn_enable_all'),
    btn_disable_all: root.getElementById('btn_disable_all'),
  };

  this._els.btn_add.addEventListener('click',(ev)=>{ev.preventDefault();ev.stopPropagation();this._openDialog({});});
  this._els.btn_enable_all.addEventListener('click',(ev)=>{ev.preventDefault();ev.stopPropagation();this._setAllEnabled(true);});
  this._els.btn_disable_all.addEventListener('click',(ev)=>{ev.preventDefault();ev.stopPropagation();this._setAllEnabled(false);});

  this._buildGrid();
  this._applyI18nStatic();
  this._rebuildOverlayColumns();
  this._layoutReady=true;

  // Adatta la card alla propria larghezza reale (es. dentro un'altra card o
  // una colonna stretta), non solo al viewport del browser: le regole
  // @container in CSS bastano per spaziature/font, ma i nomi dei giorni sono
  // testo generato in JS e vanno riscritti esplicitamente quando c'è poco
  // spazio per colonna, altrimenti restano illeggibili troncati dal CSS.
  try{
    this._ro=new ResizeObserver(()=> this._onResize());
    this._ro.observe(this);
  }catch(_){ }
}

  _toHour(val,fallback=0){ if(typeof val==='number'&&Number.isFinite(val)) return Math.max(0,Math.min(24,val)); if(typeof val==='string'&&val){ const h=parseInt(val.split(':')[0],10); if(Number.isFinite(h)) return Math.max(0,Math.min(24,h)); } return fallback; }
  _getSlotMinutes(){ const v=Number(this._config?.slot_minutes); return [15,30,45,60].includes(v)?v:60; }
  _weekdayFormatForTier(){ return this._sizeTier==='xs' ? 'narrow' : (this._sizeTier==='sm' ? 'short' : 'long'); }
  _weekdayNames(locale='it',format='long'){ const base=new Date(Date.UTC(2020,10,2)); const fmt=new Intl.DateTimeFormat(locale||'it',{weekday:format}); return Array.from({length:7},(_,i)=>{ const d=new Date(base); d.setUTCDate(base.getUTCDate()+i); return fmt.format(d); }); }

  _onResize(){
    if(this._resizeScheduled) return; this._resizeScheduled=true;
    requestAnimationFrame(()=>{
      this._resizeScheduled=false;
      if(!this._layoutReady) return;
      const w=this._els?.stage?.clientWidth||this.clientWidth||0;
      const tier=w<340?'xs':(w<480?'sm':'lg');
      if(tier!==this._sizeTier){
        this._sizeTier=tier;
        this._buildGrid();
      }
      this._rebuildOverlayColumns();
    });
  }

  _buildGrid(){
    const g=this._els.grid; if(!g) return;
    g.innerHTML='';
    const days=this._weekdayNames(this._config.locale,this._weekdayFormatForTier());
    g.appendChild(this._cell('','day')); for(const d of days) g.appendChild(this._cell(d,'day'));
    const startHour=this._toHour(this._config.start_hour,6);
    const endHour=this._toHour(this._config.end_hour,22);
    const slotMin=this._getSlotMinutes();
    let curMin=startHour*60; const endMin=endHour*60;
    while(curMin<endMin){
      const hh=Math.floor(curMin/60); const mm=curMin%60;
      const label=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;
      g.appendChild(this._cell(label,'time'));
      for(let wd=0;wd<7;wd++){ const c=this._cell('',''); c.dataset.wd=String(wd); c.dataset.h=String(hh); g.appendChild(c); }
      curMin+=slotMin;
    }
    this._measure();
  }

  _applyI18nStatic(){
    if(!this._els) return;
    if(this._els.btn_add) this._els.btn_add.textContent=this._t('addRule');
    if(this._els.btn_enable_all) this._els.btn_enable_all.textContent=this._t('enable');
    if(this._els.btn_disable_all) this._els.btn_disable_all.textContent=this._t('disable');
  }

  _cell(t,c){ const d=document.createElement('div'); d.className='cell '+(c||''); if(t) d.textContent=t; return d; }
  _measure(){ const headerCell=this.shadowRoot.querySelector('.grid .day'); const timeCell=this.shadowRoot.querySelector('.grid .time'); this._headerPx=headerCell?headerCell.getBoundingClientRect().height:40; this._rowPx=timeCell?timeCell.getBoundingClientRect().height:40; }

  _rebuildOverlayColumns(){
    const overlay=this._els.overlay; if(!overlay) return;
    const grid=this._els.grid; if(!grid) return;
    const gr=grid.getBoundingClientRect();
    const headers=this.shadowRoot.querySelectorAll('.grid .day');
    const want=7;
    let cols=Array.from(overlay.querySelectorAll('.daycol'));
    for(let i=cols.length;i<want;i++){ const col=document.createElement('div'); col.className='daycol'; col.dataset.day=String(i); overlay.appendChild(col); cols.push(col); }
    cols=Array.from(overlay.querySelectorAll('.daycol')).slice(0,want);
    cols.forEach((col,i)=>{ col.dataset.day=String(i); });
    for(let i=0;i<want;i++){
      const hd=headers[i+1]; const col=cols[i];
      if(!hd||!col) continue;
      const r=hd.getBoundingClientRect();
      const left=r.left-gr.left; const width=r.width;
      col.style.left=left+'px'; col.style.width=width+'px';
    }
    this._measure();
    this._relayoutBlocks();
  }

  _resolveRulesEntity(hass){
    if(this._config.rules_entity&&hass.states[this._config.rules_entity]) return this._config.rules_entity;
    return undefined;
  }

  _ensureDayColumn(day){
    const col = this._els?.overlay?.querySelector(`.daycol[data-day="${day}"]`);
    return col || null;
  }

  _sanitizeIcon(iconRaw){ const v=String(iconRaw||'').trim(); return v.startsWith('mdi:')?v:''; }
  _uidForRule(r){ const real=r?.id??r?.uid; if(real!=null&&String(real)!=='') return String(real); const day=Number(r?.day??r?.weekday??-1); const start=String(r?.start||r?.time||'').slice(0,5); const end=String(r?.end||'').slice(0,5); const title=String(r?.title||r?.service||''); const svc=String(r?.service||''); const esvc=String(r?.end_service||''); return 's:'+[day,start,end,title,svc,esvc].join('|'); }

  // Multi-slot: un uid per blocco è "<uid regola>::s<indice slot>", perché
  // una regola può renderizzare più blocchi (uno per fascia oraria).
  // ruleOrUid può essere l'oggetto regola completo oppure già un id/uid.
  _uidForSlot(ruleOrUid,idx){
    const base=(ruleOrUid&&typeof ruleOrUid==='object')?this._uidForRule(ruleOrUid):String(ruleOrUid);
    return `${base}::s${idx}`;
  }

  // Slot effettivi di una regola: rule.slots se presente e non vuoto,
  // altrimenti un singolo slot ricostruito dai campi flat legacy
  // (day/start/end/end_day) — stessa logica di fallback usata lato backend
  // (slots.py::iter_slots). Unica fonte di verità per questo fallback,
  // usata sia per il rendering (_expandRuleSlots) sia per il confronto
  // ottimistico (_slotsSignature).
  _effectiveSlots(rule){
    if(Array.isArray(rule?.slots)&&rule.slots.length) return rule.slots;
    return [{
      day: rule?.day??rule?.weekday,
      start: rule?.start??rule?.time,
      ...(rule?.end?{end:rule.end}:{}),
      ...(rule?.end_day!=null&&rule?.end_day!==''?{end_day:rule.end_day}:{}),
    }];
  }

  // Vista "appiattita" di UNO slot: {...rule, ...slot}, senza ereditare
  // end/end_day di un ALTRO slot della stessa regola quando questo slot non
  // li ha (rule.end/rule.end_day sono lo specchio di slots[0] lato backend,
  // quindi andrebbero rimossi esplicitamente per gli slot successivi).
  _flattenSlot(rule,slot){
    const flat={ ...rule, ...slot };
    if(!('end' in slot)) delete flat.end;
    if(!('end_day' in slot)) delete flat.end_day;
    return flat;
  }

  // Espande una regola nelle sue fasce, restituendo per ciascuna una vista
  // "appiattita" {...rule, ...slot, _slot_index} così _decorateBlock/
  // _computeGeom restano invariati (operano già su un oggetto con un solo
  // day/start/end/end_day, esattamente come prima del multi-slot).
  _expandRuleSlots(rule){
    return this._effectiveSlots(rule).map((slot,idx)=>{
      const flat=this._flattenSlot(rule,slot);
      flat._slot_index=idx;
      return flat;
    });
  }

  // "HH:MM" -> minuti dalla mezzanotte (0 se mancante o non valido).
  _hmToMin(t){ const [h,m]=String(t||'0:0').split(':').map(Number); return (h||0)*60+(m||0); }

  _decorateBlock(block,rule,cont,segDay){
    const color=_normalizeHex(rule.color||rule.ui_color||this._config.default_color,this._config.default_color);
    block.style.background=color; block.style.borderColor=_darkenHex(color,25); block.style.color=_idealTextColor(color);
    block.innerHTML='';
    const icon=(rule.icon&&String(rule.icon).startsWith('mdi:'))?String(rule.icon):'';
    if(icon){ const ic=document.createElement('ha-icon'); ic.setAttribute('icon',icon); block.appendChild(ic); }
    const label=(rule.title||rule.service||'Action'); const span=document.createElement('span'); span.textContent=label; block.appendChild(span);
    const startStr=(rule.start||rule.time||'00:00').slice(0,5); const endStr=(rule.end||startStr).slice(0,5);
    block.title=`${label} — ${startStr}${rule.end?' → '+endStr:''}`;
    block.dataset.day=String(Number(rule.day??rule.weekday??-1));
    block.dataset.endDay=(rule.end_day!=null&&rule.end_day!=='')?String(Number(rule.end_day)):'';
    block.dataset.start=startStr; block.dataset.end=endStr;
    if(cont){
      const ed=this._effEndDay(block.dataset.day,rule.end_day,this._hmToMin(startStr),this._hmToMin(endStr));
      block.dataset.cont=cont; block.dataset.srcDay=block.dataset.day; block.dataset.day=String(segDay); block.dataset.endDay=String(ed);
      block.title=`${label} — ${startStr} → ${endStr}`;
    }
    const geom=this._computeGeom({...rule,day:cont?Number(block.dataset.srcDay):rule.day,end_day:cont?block.dataset.endDay:rule.end_day},cont);
    block.style.top=`${geom.top}px`; block.style.height=`${geom.height}px`;
    const enabled = (rule.enabled !== false);
    block.classList.toggle('disabled', !enabled);
    this._scheduleLanes();
  }

  // Durata in slot, "day-aware": se end_day differisce dal giorno di start
  // (regola notturna/a cavallo di giorni), tiene conto della differenza di
  // giorni invece di calcolare solo sui minuti nel giorno (che darebbe una
  // durata negativa e collassava il blocco a 1 slot).
  _durationSlots(day,endDay,startAbsMin,endAbsMin,slotMin){
    const d=Number(day); const ed=this._effEndDay(day,endDay,startAbsMin,endAbsMin);
    const dayDelta=(Number.isFinite(d)&&Number.isFinite(ed))?((ed-d+7)%7):0;
    return ((dayDelta*1440)+endAbsMin-startAbsMin)/slotMin;
  }

  // Giorno di fine effettivo (specchio di slots.effective_end_day lato backend):
  // end_day esplicito vince; altrimenti fine < inizio => giorno dopo (overnight).
  _effEndDay(day,endDay,startAbsMin,endAbsMin){
    const d=Number(day);
    if(endDay!=null&&endDay!==''&&Number.isFinite(Number(endDay))) return Number(endDay);
    return (Number.isFinite(d)&&endAbsMin<startAbsMin)?(d+1)%7:d;
  }

  _computeGeom(rule,cont){
    const startStr=(rule.start||rule.time||'00:00').slice(0,5);
    const endStr=(rule.end||startStr).slice(0,5);
    const startHour=this._toHour(this._config.start_hour,6); const slotMin=this._getSlotMinutes(); const startMinBaseline=startHour*60;
    const startAbsMin=this._hmToMin(startStr); const endAbsMin=this._hmToMin(endStr);
    const day=rule.day??rule.weekday??0; const endDay=rule.end_day;
    const deltaStartSlots=(startAbsMin-startMinBaseline)/slotMin;
    const durationSlots=this._durationSlots(day,endDay,startAbsMin,endAbsMin,slotMin);
    const headerPx=this._headerPx||40, rowPx=this._rowPx||40;
    const gridBottom=headerPx+((this._toHour(this._config.end_hour,22)*60-startMinBaseline)/slotMin)*rowPx;
    // Fascia a cavallo di mezzanotte: il blocco del giorno di inizio arriva
    // a fondo griglia, la continuazione parte dall'alto del giorno dopo.
    if(cont==='mid') return {top:headerPx,height:Math.max(20,gridBottom-headerPx)};
    if(cont){
      const h=((endAbsMin-startMinBaseline)/slotMin)*rowPx;
      return {top:headerPx,height:Math.max(20,Math.min(h,gridBottom-headerPx))};
    }
    const rawTop=headerPx+(deltaStartSlots*rowPx); const top=Math.max(headerPx,rawTop);
    let height=Math.max(20,(durationSlots<=0 ? (1*rowPx) : (durationSlots*rowPx)));
    if(this._effEndDay(day,endDay,startAbsMin,endAbsMin)!==Number(day)) height=Math.max(20,gridBottom-top);
    return {top,height};
  }

  _relayoutBlocks(){
    const overlay=this._els?.overlay; if(!overlay) return;
    overlay.querySelectorAll('.rule').forEach(block=>{
      const day=Number(block.dataset.day??-1);
      const cont=block.dataset.cont||'';
      const startStr=String(block.dataset.start||'00:00'); const endStr=String(block.dataset.end||startStr);
      const {top,height}=this._computeGeom({day:cont?Number(block.dataset.srcDay):day,start:startStr,end:endStr,end_day:block.dataset.endDay},cont);
      block.style.top=`${top}px`; block.style.height=`${height}px`;
      if(!Number.isNaN(day)&&day>=0&&day<=6){
        const curr=block.closest('.daycol')?.dataset?.day;
        if(String(curr)!==String(day)){
          const col=this._ensureDayColumn(day); if(col){ block.remove(); col.appendChild(block); }
        }
      }
    });
    this._scheduleLanes();
  }

  // Lane layout: in ogni colonna-giorno i blocchi che si sovrappongono nel
  // tempo vengono affiancati (una "lane" ciascuno) invece di sovrapporsi.
  // Un gruppo è una catena di blocchi che si toccano a cascata; ogni blocco
  // prende la prima lane libera e la larghezza del gruppo si divide per il
  // numero di lane usate. Chiamata in modo differito (_scheduleLanes) perché
  // top/height dei blocchi vengono scritti in momenti diversi.
  _scheduleLanes(){
    if(this._lanesQueued) return;
    this._lanesQueued=true;
    requestAnimationFrame(()=>{ this._lanesQueued=false; try{ this._applyLanes(); }catch(_){ } });
  }

  _applyLanes(){
    const overlay=this._els?.overlay; if(!overlay) return;
    overlay.querySelectorAll('.daycol').forEach(col=>{
      const items=Array.from(col.children).filter(b=>b.classList?.contains('rule')).map(b=>({b,top:parseFloat(b.style.top)||0,h:parseFloat(b.style.height)||0}));
      items.sort((x,y)=> x.top-y.top || y.h-x.h);
      let group=[], groupEnd=-Infinity;
      const flush=()=>{
        if(!group.length) return;
        const laneEnds=[];
        group.forEach(it=>{
          let lane=laneEnds.findIndex(end=> end<=it.top+0.5);
          if(lane<0){ lane=laneEnds.length; laneEnds.push(0); }
          laneEnds[lane]=it.top+it.h; it.lane=lane;
        });
        const n=laneEnds.length;
        group.forEach(it=>{
          const st=it.b.style;
          if(n===1){ st.left=''; st.right=''; st.width=''; }
          else { st.left=`calc(${it.lane} * 100% / ${n} + 2px)`; st.width=`calc(100% / ${n} - 4px)`; st.right='auto'; }
          it.b.dataset.lane=n>1?`${it.lane+1}/${n}`:'';
        });
        group=[]; groupEnd=-Infinity;
      };
      items.forEach(it=>{
        if(group.length && it.top>=groupEnd-0.5) flush();
        group.push(it); groupEnd=Math.max(groupEnd,it.top+it.h);
      });
      flush();
    });
  }

  // Fascia a cavallo di giorni: un blocco "continuazione" per ogni giorno dopo
  // quello di inizio. I giorni intermedi sono a tutta altezza, l'ultimo va
  // dall'alto della griglia all'ora di fine. I blocchi non più necessari
  // (fascia accorciata) vengono rimossi dalla pulizia degli orfani.
  _syncContBlock(block,sv,uid,rule,seenUids,existingBlocks){
    const day=Number(sv.day??sv.weekday);
    const endDay=sv.end?this._effEndDay(day,sv.end_day,this._hmToMin(sv.start),this._hmToMin(sv.end)):day;
    const span=(endDay-day+7)%7;
    const baseline=this._toHour(this._config.start_hour,6)*60;
    for(let i=1;i<=span;i++){
      const last=(i===span);
      if(last&&this._hmToMin(sv.end)<=baseline) break;
      const cuid=uid+'#cont'+i;
      seenUids.add(cuid);
      const segDay=(day+i)%7;
      const col=this._ensureDayColumn(segDay); if(!col) continue;
      let cont=existingBlocks.get(cuid);
      if(!cont){
        cont=document.createElement('div'); cont.className='rule cont'; cont.dataset.uid=cuid;
        cont.addEventListener('click',(ev)=>{ ev.preventDefault(); ev.stopPropagation(); requestAnimationFrame(()=> this._openDialogFresh(rule, cont)); });
      }
      if(cont.parentNode!==col) col.appendChild(cont);
      if(block.dataset.realId!=null) cont.dataset.realId=block.dataset.realId;
      this._decorateBlock(cont,sv,last?'end':'mid',segDay);
    }
  }


  _slotsSignature(r){
    return this._effectiveSlots(r).map(s=>[
      Number(s.day),
      String(s.start||'').slice(0,5),
      String(s.end||'').slice(0,5),
      (s.end_day!=null&&s.end_day!=='')?Number(s.end_day):'',
    ].join('|')).join(';');
  }

  _rulesEqual(a,b){
    if(!a||!b) return false;
    const g=(r)=>({
      slots:this._slotsSignature(r),
      title:String(r.title||r.service||''),
      color:String(r.color||r.ui_color||''),
      icon:(r.icon&&String(r.icon).startsWith('mdi:'))?String(r.icon):'',
      service:String(r.service||''),
      end_service:String(r.end_service||''),
      enabled:(r.enabled!==false),
      tags:_tagsToArray(r.tags).sort().join('|')
    });
    const A=g(a),B=g(b);
    return A.slots===B.slots&&A.title===B.title&&A.color===B.color&&A.icon===B.icon&&A.service===B.service&&A.end_service===B.end_service&&A.enabled===B.enabled&&A.tags===B.tags;
  }


_getFreshRuleById(rid, fallbackRule){
  try{
    const st = this._hass?.states?.[this._rulesEntityId];
    const rules = st?.attributes?.rules || [];
    const found = rules.find(x => String(x?.id ?? x?.uid ?? '') === String(rid ?? ''));
    return found || fallbackRule;
  }catch(_){
    return fallbackRule;
  }
}

  // Apre il dialog di modifica di una regola: usato anche dal tag manager, che
  // crea un'istanza di questa card fuori dalla dashboard solo per il dialog.
  openRuleEditor(rule){
    const rid=rule?.id??rule?.uid;
    this._openDialog({ existing: this._getFreshRuleById(rid, rule) });
  }

_openDialogFresh(fallbackRule, blockEl){
  const rid = blockEl?.dataset?.realId || blockEl?.dataset?.uid || fallbackRule?.id || fallbackRule?.uid;
  const fresh = this._getFreshRuleById(rid, fallbackRule);
  this._openDialog({ existing: fresh, blockEl });
}



async _setAllEnabled(enabled){
  try{
    if(!this._hass || !this._rulesEntityId) return;

    const pid = this._getPlannerId();
    const st = this._hass.states?.[this._rulesEntityId];
    const rules = (st?.attributes?.rules) || [];
    if(!Array.isArray(rules) || !rules.length) return;

    if(!enabled){
      const activeCount = rules.filter(r => r?.enabled !== false).length;
      if(!activeCount) return;
      const ok = confirm(this._t('confirmDisableAll',activeCount));
      if(!ok) return;
    }

    // prendo gli id reali
    const ids = rules
      .map(r => r?.id ?? r?.uid)
      .filter(x => x != null && String(x).trim() !== '')
      .map(x => String(x));

    if(!ids.length) return;

    // batching per non stressare HA
    const batchSize = 10;
    for(let i=0; i<ids.length; i+=batchSize){
      const batch = ids.slice(i, i+batchSize);
      await Promise.all(batch.map(id =>
        this._hass.callService('chronotask', 'update_rule', pid ? { planner_id: pid, id, enabled } : { id, enabled })
      ));
      // piccola pausa tra batch
      await new Promise(res => setTimeout(res, 120));
    }

    // refresh UI
    this._scheduleUpdate();

  }catch(err){
    console.error('ChronoTask setAllEnabled error:', err);
  }
}


  _getPlannerId(){
    try{
      const eid=this._rulesEntityId;
      const st = (eid && this._hass?.states?.[eid]) ? this._hass.states[eid] : undefined;
      return this._config.planner_id || st?.attributes?.planner_id || this._plannerId;
    }catch(_){ return this._config.planner_id; }
  }

  async _update(){
    if(!this._hass||!this._els) return;
    this._applyI18nStatic();

    if(!this._rulesEntityId||!this._hass.states[this._rulesEntityId]){
      this._els.title.textContent=`${this._config.title||this._t('defaultTitle')} — ${this._t('configureRulesEntity')}`;
      return;
    }
    this._els.title.textContent=this._config.title||this._t('defaultTitle');

    // Rimuovi SOLO temp scaduti; non toccare i blocchi pending ottimistici
    try{
      const now=Date.now();
      this._els.overlay.querySelectorAll('.rule.temp').forEach(el=>{
        const pid = el.dataset.pendingId ? String(el.dataset.pendingId) : '';
        if (pid && this._pendingEdits.has(pid)) return;
        const ts=Number(el.dataset.tempTs||0);
        if(ts && (now-ts)>this._pendingTTL) el.remove();
      });
    }catch(_){ }

    const st=this._hass.states[this._rulesEntityId];
    const rules=(st?.attributes?.rules)||[];
    this._plannerId=st?.attributes?.planner_id||undefined;

    this._rebuildOverlayColumns();
    this._measure();

    // Cleanup pending scaduti
    const now=Date.now();
    for(const [rid,entry] of Array.from(this._pendingEdits.entries())){
      if(!entry) { this._pendingEdits.delete(rid); continue; }
      const until = Number(entry.until||0);
      if (!until || now>until) this._pendingEdits.delete(rid);
    }

    const overlay=this._els.overlay;

    // Indicizza blocchi reali (non temp)
    const existingBlocks=new Map();
    overlay.querySelectorAll('.rule:not(.temp)').forEach(block=>{
      const uid=block.dataset.uid||'';
      if(uid) existingBlocks.set(uid, block);
    });

    const seenUids=new Set();
    for(const r of rules){
      const realId = (r.id ?? r.uid ?? null);
      const pending = realId ? this._pendingEdits.get(String(realId)) : null;

      if (pending) {
        if (!this._rulesEqual(r, pending.payload)) {
          // Il sensore non riflette ancora l'edit ottimistico (può aver
          // cambiato anche il NUMERO di fasce): non renderizzare nessuno dei
          // blocchi reali di questa regola finché non arriva l'update.
          continue;
        } else {
          // Il sensore riflette -> rimuovi stato pending e normalizza i blocchi ottimistici
          overlay.querySelectorAll(`.rule[data-pending-id="${_cssEscape(String(realId))}"]`).forEach(pendEl=>{
            pendEl.classList.remove('pending');
            pendEl.removeAttribute('data-pending-id');
          });
          this._pendingEdits.delete(String(realId));
        }
      }

      for(const sv of this._expandRuleSlots(r)){
        const day=Number(sv.day??sv.weekday);
        if(Number.isNaN(day)||day<0||day>6) continue;

        const uid=this._uidForSlot(r, sv._slot_index);
        seenUids.add(uid);
        let block=existingBlocks.get(uid);
        if(!block){
          const daycol=this._ensureDayColumn(day); if(!daycol) continue;
          block=document.createElement('div');
          block.className='rule';
          block.dataset.uid=uid;
          if (realId!=null) block.dataset.realId = String(realId);
          daycol.appendChild(block);
          block.addEventListener('click',(ev)=>{
            ev.preventDefault(); ev.stopPropagation();
            requestAnimationFrame(()=> this._openDialogFresh(r, block));
          });
        } else {
          if (realId!=null) block.dataset.realId = String(realId);
        }

        this._decorateBlock(block,sv);
        this._syncContBlock(block,sv,uid,r,seenUids,existingBlocks);
      }
    }

    // Rimuovi orfani (non-temp) ma NON quelli marcati pending-id attivo o realId in pending
    overlay.querySelectorAll('.rule:not(.temp)').forEach(block=>{
      const uid=block.dataset.uid||'';
      const pid = block.dataset.pendingId ? String(block.dataset.pendingId) : '';
      const realId = block.dataset.realId || uid;
      const isPending = (pid && this._pendingEdits.has(pid)) || (realId && this._pendingEdits.has(String(realId)));
      if(uid && !seenUids.has(uid) && !isPending){
        block.remove();
      }
    });
    this._scheduleLanes();
  }

  // Wrapper multi-slot: un rule "temp" ottimistico va renderizzato una volta
  // per fascia (payload.slots), non una sola volta per l'intera regola.
  _renderTempBlocks(payload,opts={}){
    const slotsArr=(Array.isArray(payload.slots)&&payload.slots.length) ? payload.slots : [payload];
    slotsArr.forEach(slot=>{
      this._renderTempBlock(this._flattenSlot(payload,slot), opts);
    });
  }

  _renderTempBlock(rule,opts={}){
    const day=Number(rule.day??rule.weekday);
    if(isNaN(day)||day<0||day>6) return;
    const daycol=this._els.overlay.querySelector(`.daycol[data-day="${day}"]`);
    if(!daycol) return;
    const block=document.createElement('div');
    block.className='rule temp';
    if(opts.pendingId) block.dataset.pendingId=String(opts.pendingId);
    block.dataset.tempTs=String(Date.now());
    daycol.appendChild(block);
    this._decorateBlock(block,rule);
    const span=block.querySelector('span'); if(span) span.textContent+=' (…)';
  }


  _openDialog(ctx={}){
    if(this._activeDialog){ setTimeout(()=>{ if(!this._activeDialog) this._openDialog(ctx); },120); return; }
    const HaDialog=customElements.get('ha-dialog'); if(!HaDialog){ alert(this._t('dialogNotAvailable')); return; }
    const existing=ctx.existing||null; const prefill=ctx.prefill||null;
    const dlg=document.createElement('ha-dialog'); this._activeDialog=dlg; dlg.open=true; try{ dlg.scrimClickAction='close'; dlg.escapeKeyAction='close'; }catch(_){ }
    dlg.addEventListener('closed',()=>{ try{ dlg.remove(); }catch(_){ } if(this._activeDialog===dlg) this._activeDialog=null; });

    const content=document.createElement('div'); content.classList.add('apw-root'); content.style.minWidth='360px'; content.style.maxWidth='92vw';
    const dialogTitleText= existing ? this._t('editRule') : (prefill ? this._t('newRuleDup') : this._t('newRule'));

    content.innerHTML=`<style>
.ct-days{display:flex;flex-wrap:wrap;gap:4px}
.ct-day{min-width:38px;padding:5px 8px;border:1px solid var(--divider-color);border-radius:999px;background:transparent;color:var(--primary-text-color);cursor:pointer;font:inherit;font-size:12px}
.ct-day.on{background:var(--primary-color);border-color:var(--primary-color);color:var(--text-primary-color,#fff)}
.ct-presets{display:flex;gap:12px;margin-top:6px}
.ct-preset{border:none;background:none;color:var(--primary-color);cursor:pointer;font:inherit;font-size:12px;padding:0}
.slot-row-actions{display:flex;align-items:center;gap:2px}
.text-btn.small{padding:4px 8px;font-size:11px}
.ct-hint{font-size:11px;color:var(--secondary-text-color);margin-top:3px;line-height:1.3}
.ct-req{color:var(--error-color,#db4437);margin-left:2px}
.ct-more{margin:6px 0 4px}.ct-more>summary{cursor:pointer;color:var(--primary-color);font-size:13px;margin-bottom:6px}
.form-row textarea{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);min-height:64px;font:inherit;resize:vertical}
.ct-rgb{display:flex;gap:6px;align-items:center}.ct-rgb input[type=color]{width:48px;min-width:48px;padding:2px}
.ct-unit-row{display:flex;gap:6px;align-items:center}.ct-unit{font-size:12px;color:var(--secondary-text-color);white-space:nowrap}
.ct-multi{display:flex;flex-wrap:wrap;gap:4px 14px}.ct-multi label{display:inline-flex;align-items:center;gap:4px;font-size:13px;margin:0}
.ct-multi input{width:auto;min-height:0;padding:0}
.ct-error{color:var(--error-color,#db4437);font-size:13px;padding:6px 2px 0}
</style><style>.apw-root{display:flex;flex-direction:column;max-height:min(80vh,680px)}.dialog-header{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:0 0 8px}.dialog-header-side{display:flex;align-items:center;gap:4px}.dialog-header-left{justify-self:start}.dialog-header-right{justify-self:end}.dialog-title{font-weight:600;font-size:16px;text-align:center}.danger{color:var(--error-color,#b00020)}.form-row{margin:10px 0}.form-row label{display:block;font-size:12px;opacity:.8;margin-bottom:4px}.form-row input,.form-row select{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);min-height:40px}.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.dialog-scroll{flex:1 1 auto;overflow:auto;padding:0}.footer3{display:flex;align-items:center;justify-content:center;gap:32px;padding:12px 0 0}.inline2{display:flex;align-items:center;justify-content:space-between;gap:8px}.chip{display:inline-block;padding:2px 8px;border:1px solid var(--divider-color);border-radius:999px;font-size:12px;opacity:.9}.small{font-size:12px;opacity:.8}.slot-row{border:1px solid var(--divider-color);border-radius:10px;padding:10px;margin-bottom:10px;position:relative}.slot-row-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:2px}.slot-row-title{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.03em;opacity:.7}.icon-btn{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border:none;border-radius:50%;background:transparent;color:var(--primary-text-color);font-size:18px;line-height:1;cursor:pointer;padding:0}.icon-btn:hover{background:var(--divider-color)}.icon-btn.small{width:28px;height:28px;font-size:15px}.text-btn{display:inline-flex;align-items:center;justify-content:center;border:none;background:transparent;cursor:pointer;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;color:var(--primary-color);font-family:inherit}.text-btn:hover{background:var(--divider-color)}.text-btn:active{transform:translateY(1px)}.text-btn.danger{color:var(--error-color,#b00020)}.text-btn:disabled{opacity:.5;cursor:default}</style>
      <div class="dialog-header">
        <div class="dialog-title" id="dlg_title">${dialogTitleText}</div>
        <div class="dialog-header-side dialog-header-right">
          <button type="button" class="text-btn" id="btn_duplicate_text" style="${existing?'':'visibility:hidden'}">${this._t('duplicate')}</button>
          <button type="button" class="text-btn danger" id="btn_delete_text" style="${existing?'':'visibility:hidden'}">${this._t('delete')}</button>
        </div>
      </div>
      <input type="hidden" id="f_id" />
      <div class="dialog-scroll">
        <div class="form-row inline2">
          <div style="flex:1 1 auto;">
            <label for="f_title">${this._t('title')}</label>
            <input id="f_title" placeholder="${this._t('titlePlaceholder')}" />
          </div>
        </div>

        <div class="two">
          <div class="form-row" id="color_wrap"><label for="f_color">${this._t('labelColor')}</label><input id="f_color" type="color" /></div>
          <div class="form-row" id="icon_wrap"><label for="f_icon">${this._t('labelIcon')}</label></div>
        </div>

        <div class="form-row">
          <div class="inline2">
            <div><span class="small">${this._t('active')}</span></div>
            <div id="enabled_wrap"></div>
          </div>
        </div>

        <div class="form-row">
          <label for="f_tags">${this._t('tagsLabel')}</label>
          <input id="f_tags" placeholder="${this._t('tagsPlaceholder')}" />
        </div>

        <div class="form-row" id="row_entity"><label for="f_entity">${this._t('entity')}</label></div>

        <div class="section"><div class="section-title">${this._t('timeSlots')}</div>
          <div id="slots_wrap"></div>
          <div class="form-row" style="text-align:right"><button type="button" class="text-btn" id="btn_add_slot">${this._t('addSlot')}</button></div>
        </div>

        <div class="section"><div class="section-title">${this._t('actionStart')}</div>
          <div class="form-row"><label for="f_service_sel">${this._t('action')}</label><select id="f_service_sel"></select></div>
          <div id="svc_fields"></div>
        </div>

        <div class="section"><div class="section-title">${this._t('actionEnd')}</div>
          <div class="form-row"><label for="f_service_sel_end">${this._t('action')}</label><select id="f_service_sel_end"></select></div>
          <div id="svc_fields_end"></div>
        </div>
      </div>
      <div class="ct-error" id="dlg_error" hidden></div>
      <div class="footer3"><button type="button" class="text-btn" id="btn_cancel">${this._t('cancel')}</button><button type="button" class="text-btn" id="btn_save">${this._t('save')}</button></div>`;

    dlg.appendChild(content); document.body.appendChild(dlg);

    const $=(sel)=>content.querySelector(sel);
    const f_id=$('#f_id'), f_title=$('#f_title');
    const f_color=$('#f_color'); const row_entity=$('#row_entity'); const f_service_sel=$('#f_service_sel'); const svc_fields=$('#svc_fields'); const f_service_sel_end=$('#f_service_sel_end'); const svc_fields_end=$('#svc_fields_end'); const icon_wrap=$('#icon_wrap');
    const f_tags=$('#f_tags');
    const slots_wrap=$('#slots_wrap');

    // Chiudi/Annulla collegati SUBITO, prima di qualunque setup rischioso
    // (picker HA creati a mano, render dei campi servizio, ecc.). Se
    // qualcosa più avanti lancia un'eccezione, l'utente deve poter comunque
    // chiudere il dialog invece di restarci bloccato dentro senza via
    // d'uscita — prima questi due erano collegati in fondo alla funzione,
    // insieme a Salva, quindi un errore ovunque nel mezzo li disattivava
    // tutti e tre in blocco.
    const doClose=()=>{
      try{ dlg.close(); }catch(_){ }
      // Non fidarsi che l'evento 'closed' scatti sempre (dipende dal
      // funzionamento interno di ha-dialog): puliamo comunque a mano.
      try{ dlg.remove(); }catch(_){ }
      if(this._activeDialog===dlg) this._activeDialog=null;
    };
    const showError=(msg)=>{ const e=$('#dlg_error'); if(!e) return; e.textContent=msg||''; e.hidden=!msg; };
    const btn_cancel_early=$('#btn_cancel');
    if(btn_cancel_early) btn_cancel_early.addEventListener('click',(ev)=>{ ev.preventDefault(); ev.stopPropagation(); doClose(); });

    const _cap=(s)=>s.charAt(0).toUpperCase()+s.slice(1);
    const DAY_SHORT=this._weekdayNames(_ctLang(this._hass),'short').map(_cap);
    const OFFSET_OPTIONS=`<option value="">${this._t('sameAsStart')}</option><option value="1">${this._t('endNextDay')}</option>`
      +[2,3,4,5,6].map(n=>`<option value="${n}">${this._t('endPlusDays',n)}</option>`).join('');
    const PRESETS={weekdays:[0,1,2,3,4],weekend:[5,6],all:[0,1,2,3,4,5,6]};

    // --- Fasce orarie: ogni riga ha orari e uno o più giorni. Al salvataggio
    // una riga diventa una fascia per ogni giorno selezionato; riaprendo la
    // regola, le fasce con gli stessi orari tornano raggruppate in una riga.
    // Il giorno di fine è relativo ("giorno dopo", "+2 giorni"...), così vale
    // per tutti i giorni della riga. I dati salvati restano fasce singole. ---
    const updateRemoveButtonsVisibility=()=>{
      const rows=slots_wrap.querySelectorAll('.slot-row');
      rows.forEach(r=>{ const btn=r.querySelector('.btn_remove_slot'); if(btn) btn.style.visibility = rows.length>1 ? 'visible' : 'hidden'; });
    };
    const setRowDays=(row,days)=>{
      const set=new Set((days||[]).map(Number));
      row.querySelectorAll('.ct-day').forEach(b=>{ const on=set.has(Number(b.dataset.day)); b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); });
    };
    const readRow=(row)=>({
      days:[...row.querySelectorAll('.ct-day.on')].map(b=>Number(b.dataset.day)).sort((a,b)=>a-b),
      start:(row.querySelector('.f_slot_start').value||'').slice(0,5),
      end:(row.querySelector('.f_slot_end').value||'').trim().slice(0,5),
      offset:(row.querySelector('.f_slot_end_offset').value||'').trim(),
    });
    const makeSlotRow=(prefill,afterRow)=>{
      const row=document.createElement('div'); row.className='slot-row';
      row.innerHTML=`
        <div class="slot-row-head">
          <span class="slot-row-title">${this._t('slotLabel')}</span>
          <span class="slot-row-actions">
            <button type="button" class="text-btn small btn_dup_slot">${this._t('duplicateSlot')}</button>
            <button type="button" class="icon-btn small btn_remove_slot" aria-label="${this._t('removeSlot')}">🗑</button>
          </span>
        </div>
        <div class="form-row"><label>${this._t('slotDays')}</label>
          <div class="ct-days">${DAY_SHORT.map((n,i)=>`<button type="button" class="ct-day" data-day="${i}" aria-pressed="false">${n}</button>`).join('')}</div>
          <div class="ct-presets">
            <button type="button" class="ct-preset" data-preset="weekdays">${this._t('presetWeekdays')}</button>
            <button type="button" class="ct-preset" data-preset="weekend">${this._t('presetWeekend')}</button>
            <button type="button" class="ct-preset" data-preset="all">${this._t('presetAll')}</button>
          </div>
        </div>
        <div class="two">
          <div class="form-row"><label>${this._t('startTime')}</label><input class="f_slot_start" type="time" step="60" value="08:00" /></div>
          <div class="form-row"><label>${this._t('endTimeOpt')}</label><input class="f_slot_end" type="time" step="60" /></div>
        </div>
        <div class="form-row"><label>${this._t('endDay')}</label><select class="f_slot_end_offset">${OFFSET_OPTIONS}</select></div>`;
      if(afterRow) afterRow.after(row); else slots_wrap.appendChild(row);
      if(prefill){
        setRowDays(row,prefill.days);
        if(prefill.start) row.querySelector('.f_slot_start').value=String(prefill.start).slice(0,5);
        if(prefill.end) row.querySelector('.f_slot_end').value=String(prefill.end).slice(0,5);
        if(prefill.offset!=null&&prefill.offset!=='') row.querySelector('.f_slot_end_offset').value=String(prefill.offset);
      }
      row.querySelectorAll('.ct-day').forEach(b=> b.addEventListener('click',(ev)=>{
        ev.preventDefault(); ev.stopPropagation();
        const on=!b.classList.contains('on'); b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false');
      }));
      row.querySelectorAll('.ct-preset').forEach(b=> b.addEventListener('click',(ev)=>{
        ev.preventDefault(); ev.stopPropagation(); setRowDays(row,PRESETS[b.dataset.preset]);
      }));
      row.querySelector('.btn_dup_slot').addEventListener('click',(ev)=>{
        ev.preventDefault(); ev.stopPropagation();
        makeSlotRow(readRow(row),row);
        updateRemoveButtonsVisibility();
      });
      row.querySelector('.btn_remove_slot').addEventListener('click',(ev)=>{
        ev.preventDefault(); ev.stopPropagation();
        if(slots_wrap.querySelectorAll('.slot-row').length<=1) return; // sempre almeno 1 fascia
        row.remove();
        updateRemoveButtonsVisibility();
      });
      return row;
    };
    // Fasce salvate -> righe: stessi orari e stesso giorno di fine relativo = stessa riga.
    const groupSlots=(slots)=>{
      const rows=[]; const index=new Map();
      for(const s of (slots||[])){
        const day=Number(s?.day); if(!Number.isFinite(day)||day<0||day>6) continue;
        const start=String(s.start||'').slice(0,5); const end=s.end?String(s.end).slice(0,5):'';
        let offset='';
        if(s.end_day!=null&&s.end_day!==''&&Number.isFinite(Number(s.end_day))){ const o=((Number(s.end_day)-day)%7+7)%7; offset=o?String(o):''; }
        const key=`${start}|${end}|${offset}`;
        if(index.has(key)){ const r=rows[index.get(key)]; if(!r.days.includes(day)) r.days.push(day); }
        else { index.set(key,rows.length); rows.push({days:[day],start,end,offset}); }
      }
      rows.forEach(r=>r.days.sort((a,b)=>a-b));
      return rows;
    };
    // Righe -> fasce singole, una per giorno selezionato.
    const collectSlots=()=>{
      const slots=[];
      slots_wrap.querySelectorAll('.slot-row').forEach(row=>{
        const r=readRow(row);
        if(!r.start) return;
        for(const day of r.days){
          const slot={ day, start:r.start };
          if(r.end) slot.end=r.end;
          if(r.offset!=='') slot.end_day=(day+Number(r.offset))%7;
          slots.push(slot);
        }
      });
      return slots;
    };
    const rowsWithoutDays=()=>[...slots_wrap.querySelectorAll('.slot-row')].filter(row=>!row.querySelector('.ct-day.on')).length;
    const btn_add_slot=$('#btn_add_slot');
    if(btn_add_slot) btn_add_slot.addEventListener('click',(ev)=>{ ev.preventDefault(); ev.stopPropagation(); makeSlotRow(null); updateRemoveButtonsVisibility(); });

    // Enabled switch
    let enabledSwitch=null;
    const enabledWrap=$('#enabled_wrap');
    if(customElements.get('ha-switch')){
      enabledSwitch=document.createElement('ha-switch');
      enabledSwitch.checked = true;
      enabledWrap.appendChild(enabledSwitch);
    } else {
      // fallback
      enabledSwitch=document.createElement('input'); enabledSwitch.type='checkbox'; enabledSwitch.checked=true;
      enabledWrap.appendChild(enabledSwitch);
    }

    let f_icon=null, icon_picker=null;
    const _buildPlainIconInput=()=>{
      icon_picker=null;
      f_icon=document.createElement('input'); f_icon.id='f_icon'; f_icon.placeholder='mdi:lightbulb'; f_icon.style.cssText='width:100%;box-sizing:border-box;min-height:40px'; icon_wrap.appendChild(f_icon);
    };
    if(customElements.get('ha-icon-picker')){
      // Un componente HA creato a mano può fallire silenziosamente in alcuni
      // contesti: non lasciamo che un errore qui (sincrono o nella creazione)
      // blocchi il resto del dialog, compresi i pulsanti collegati più avanti.
      try{
        icon_picker=document.createElement('ha-icon-picker');
        icon_picker.hass=this._hass; icon_picker.label=this._t('selectIcon'); icon_picker.value='';
        try{ icon_picker.setAttribute('outlined',''); }catch(_){ }
        icon_picker.style.cssText='display:block;width:100%;box-sizing:border-box;border:1px solid var(--divider-color);border-radius:8px;min-height:40px;padding:6px 8px;background:var(--card-background-color);color:var(--primary-text-color)';
        icon_wrap.appendChild(icon_picker);
        icon_picker.addEventListener('value-changed',ev=>{ const v=this._sanitizeIcon(ev.detail?.value); icon_picker.value=v; });
      }catch(err){
        console.error(this._t('errIconPickerFallback'),err);
        _buildPlainIconInput();
      }
    } else {
      _buildPlainIconInput();
    }
    const getIconValue=()=> (icon_picker? this._sanitizeIcon(icon_picker.value): this._sanitizeIcon(f_icon?.value||''));
    const setIconValue=(val)=>{ const v=this._sanitizeIcon(val); if(icon_picker) icon_picker.value=v; else if(f_icon) f_icon.value=v; };

    // Entity picker: campo con ricerca ed elenco a tendina costruito a mano
    // (icona, nome, id). Non usa ha-entity-picker: i componenti interni di HA
    // cambiano tra le versioni e in certi contesti non si disegnano; questo
    // dipende solo da hass.states, quindi funziona uguale per tutti.
    let f_entity;
    const includeDomains=Array.isArray(this._config.entity_include_domains)?this._config.entity_include_domains:undefined;
    const excludeDomains=Array.isArray(this._config.entity_exclude_domains)?this._config.entity_exclude_domains:undefined;
    const DOMAIN_ICONS={light:'mdi:lightbulb',switch:'mdi:toggle-switch',climate:'mdi:thermostat',sensor:'mdi:eye',binary_sensor:'mdi:checkbox-blank-circle-outline',cover:'mdi:window-shutter',fan:'mdi:fan',media_player:'mdi:cast',input_boolean:'mdi:toggle-switch-outline',input_number:'mdi:ray-vertex',input_select:'mdi:format-list-bulleted',scene:'mdi:palette',script:'mdi:script-text',automation:'mdi:robot',lock:'mdi:lock',vacuum:'mdi:robot-vacuum',water_heater:'mdi:water-boiler',humidifier:'mdi:air-humidifier',button:'mdi:gesture-tap-button',number:'mdi:ray-vertex',select:'mdi:format-list-bulleted',valve:'mdi:valve',siren:'mdi:bullhorn'};
    const buildEntityCombo=()=>{
      const all=Object.keys(this._hass?.states||{}).filter(eid=>{
        const dom=eid.split('.')[0]; if(includeDomains && !includeDomains.includes(dom)) return false; if(excludeDomains && excludeDomains.includes(dom)) return false; return true;
      }).map(eid=>{
        const at=this._hass.states[eid]?.attributes||{}; const name=at.friendly_name||'';
        return {eid,name,icon:at.icon||DOMAIN_ICONS[eid.split('.')[0]]||'mdi:shape-outline',hay:(eid+' '+name).toLowerCase()};
      }).sort((x,y)=>(x.name||x.eid).localeCompare(y.name||y.eid));

      const wrap=document.createElement('div'); wrap.style.cssText='position:relative;width:100%';
      const inp=document.createElement('input'); inp.id='f_entity'; inp.placeholder=this._t('entityPlaceholder'); inp.autocomplete='off'; inp.spellcheck=false;
      inp.setAttribute('role','combobox'); inp.style.cssText='width:100%;box-sizing:border-box;min-height:40px';
      const list=document.createElement('div'); list.setAttribute('role','listbox');
      list.style.cssText='display:none;position:absolute;left:0;right:0;top:100%;z-index:20;max-height:260px;overflow-y:auto;margin-top:2px;background:var(--card-background-color,#fff);color:var(--primary-text-color);border:1px solid var(--divider-color);border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,.28)';
      let items=[], active=-1;
      const isOpen=()=> list.style.display!=='none';
      const close=()=>{ list.style.display='none'; };
      const paint=()=>{ Array.from(list.children).forEach((row,i)=>{ row.style.background=(i===active)?'var(--secondary-background-color,rgba(127,127,127,.2))':'transparent'; if(i===active) row.scrollIntoView({block:'nearest'}); }); };
      const pick=(i)=>{ const it=items[i]; if(!it) return; inp.value=it.eid; close(); inp.dispatchEvent(new Event('change',{bubbles:true})); };
      const open=()=>{
        const toks=(inp.value||'').toLowerCase().split(/\s+/).filter(Boolean);
        items=all.filter(e=>toks.every(t=>e.hay.includes(t))).slice(0,80); active=items.length?0:-1;
        list.innerHTML='';
        items.forEach((e,i)=>{
          const row=document.createElement('div'); row.setAttribute('role','option');
          row.style.cssText='display:flex;align-items:center;gap:10px;padding:6px 10px;cursor:pointer';
          const ic=document.createElement('ha-icon'); ic.setAttribute('icon',e.icon); ic.style.cssText='--mdc-icon-size:20px;flex:none;color:var(--secondary-text-color)';
          const txt=document.createElement('div'); txt.style.cssText='min-width:0;flex:1';
          const n=document.createElement('div'); n.textContent=e.name||e.eid; n.style.cssText='white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
          txt.appendChild(n);
          if(e.name){ const id=document.createElement('div'); id.textContent=e.eid; id.style.cssText='font-size:.8em;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis'; txt.appendChild(id); }
          row.appendChild(ic); row.appendChild(txt);
          row.addEventListener('mousedown',ev=>{ ev.preventDefault(); pick(i); });
          row.addEventListener('mousemove',()=>{ if(active!==i){ active=i; paint(); } });
          list.appendChild(row);
        });
        list.style.display=items.length?'block':'none'; paint();
      };
      inp.addEventListener('focus',open);
      inp.addEventListener('input',open);
      inp.addEventListener('blur',()=> setTimeout(close,120));
      inp.addEventListener('keydown',ev=>{
        if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){
          ev.preventDefault(); if(!isOpen()){ open(); return; }
          if(items.length){ active=(active+(ev.key==='ArrowDown'?1:-1)+items.length)%items.length; paint(); }
        } else if(ev.key==='Enter'){
          if(isOpen() && active>=0){ ev.preventDefault(); ev.stopPropagation(); pick(active); }
        } else if(ev.key==='Escape'){
          if(isOpen()){ ev.preventDefault(); ev.stopPropagation(); close(); }
        }
      });
      wrap.appendChild(inp); wrap.appendChild(list); row_entity.appendChild(wrap);
      return inp;
    };
    f_entity=buildEntityCombo();
    const getEntityId=()=> (row_entity.querySelector('#f_entity')?.value||'').trim();

// Prefill existing
if (existing) {
  try {
    if (existing.id || existing.uid) {
      f_id.value = String(existing.id || existing.uid);
    }

    f_title.value = (existing.title || existing.service || 'Action').trim();

    // enabled
    enabledSwitch.checked = existing.enabled !== false;

    // tags
    f_tags.value = _tagsToText(existing.tags);
  } catch (_) {}
}

// PATCH: se è una duplicazione (prefill senza existing), l'ID deve essere vuoto
if (prefill && !existing) {
  f_id.value = "";
}


    // Prefill for new/duplicate
    if(!existing && prefill){
      try{
        if(prefill.title) f_title.value = String(prefill.title);
        enabledSwitch.checked = (prefill.enabled !== false);
        f_tags.value = _tagsToText(prefill.tags);
      }catch(_){ }
    }

    // Fasce orarie: da existing.slots / prefill.slots se presenti, altrimenti
    // una singola fascia ricostruita dai campi flat legacy (day/start/end/
    // end_day), altrimenti una riga vuota di default. Raggruppate per orari.
    try{
      const slotsSource = (existing?.slots?.length) ? existing.slots
        : (prefill?.slots?.length ? prefill.slots : null);
      let initialSlots;
      if(slotsSource){
        initialSlots = slotsSource;
      } else if(existing || prefill){
        const src = existing || prefill;
        const day = typeof src?.day==='number' ? src.day : (typeof src?.weekday==='number' ? src.weekday : 0);
        const one = { day, start: String(src?.start || src?.time || '08:00').slice(0,5) };
        if(src?.end) one.end = String(src.end).slice(0,5);
        if(typeof src?.end_day==='number') one.end_day = src.end_day;
        initialSlots = [one];
      } else {
        initialSlots = [];
      }
      groupSlots(initialSlots).forEach(r=> makeSlotRow(r));
    }catch(_){ }
    if(!slots_wrap.querySelector('.slot-row')) makeSlotRow(null);
    updateRemoveButtonsVisibility();

    const preSelStart=(existing?.service)??(prefill?.service)??'';
    const preSelEnd=(existing?.end_service)??(prefill?.end_service)??'';
    const preDataStart=(existing?.service_data)??(prefill?.service_data)??{};
    const preDataEnd=(existing?.end_service_data)??(prefill?.end_service_data)??{};
    const existingEntityId=preDataStart?.entity_id||preDataEnd?.entity_id||'';
    if(existingEntityId){ try{ (row_entity.querySelector('#f_entity')||{}).value=existingEntityId; }catch(_){ } }

    // Dynamic services & fields
    const _getDomain=(entityId)=>{ if(!entityId||typeof entityId!=='string') return ''; const i=entityId.indexOf('.'); return i>0?entityId.slice(0,i):''; };
    // --- Azioni: elenco di tutte le azioni di HA, raggruppate per dominio, con
    // quello dell'entità scelta in cima. Parametri costruiti dalla descrizione
    // che HA dà di ogni azione (selettori, limiti, campi supportati
    // dall'entità, sezioni, obbligatori), con nomi tradotti quando disponibili. ---
    const _svcMeta=(full)=>{ const [d,s]=String(full||'').split('.'); return (d&&s&&this._hass?.services?.[d]?.[s])||null; };
    // L'entità della regola va nei dati solo se l'azione la accetta (target o
    // campo entity_id); se HA non descrive l'azione si mantiene il vecchio comportamento.
    const _serviceTakesEntity=(full)=>{ const meta=_svcMeta(full); if(!meta) return true; return !!(meta.target || meta.fields?.entity_id); };
    // Menu delle azioni: solo quelle del dominio dell'entità, con "Altre
    // azioni…" in fondo per aprire l'elenco completo (es. notify.* per un
    // annuncio su un Echo). L'elenco è completo anche senza entità o quando
    // l'azione salvata è di un altro dominio, così resta visibile.
    const ACT_MORE='__ct_more__', ACT_LESS='__ct_less__';
    const _populateServiceSelect=(selectEl,domain,preselected)=>{
      if(!selectEl) return; selectEl.innerHTML='';
      const all=this._hass?.services||{};
      const inDomain=(full)=> !!domain && String(full||'').startsWith(domain+'.');
      const showAll = !domain || selectEl.dataset.all==='1' || (!!preselected && !inDomain(preselected));
      selectEl.dataset.all = showAll ? '1' : '';
      const placeholder=document.createElement('option'); placeholder.value=''; placeholder.textContent=this._t('selectService'); selectEl.appendChild(placeholder);
      const known=new Set();
      const addOption=(parent,full)=>{ known.add(full); const o=document.createElement('option'); o.value=full; o.textContent=full; parent.appendChild(o); };
      if(showAll){
        const domains=Object.keys(all).sort((a,b)=> (a===domain?-1:b===domain?1:a.localeCompare(b)));
        for(const d of domains){
          const names=Object.keys(all[d]||{}).sort(); if(!names.length) continue;
          const group=document.createElement('optgroup'); group.label=d;
          for(const n of names) addOption(group,`${d}.${n}`);
          selectEl.appendChild(group);
        }
      } else {
        for(const n of Object.keys(all[domain]||{}).sort()) addOption(selectEl,`${domain}.${n}`);
      }
      if(preselected && !known.has(preselected)){ const extra=document.createElement('option'); extra.value=preselected; extra.textContent=this._t('notInDomain',preselected); selectEl.appendChild(extra); }
      if(domain){
        const toggle=document.createElement('option');
        toggle.value = showAll ? ACT_LESS : ACT_MORE;
        toggle.textContent = showAll ? this._t('onlyDomainActions',domain) : this._t('otherActions');
        selectEl.appendChild(toggle);
      }
      selectEl.value=preselected||'';
    };
    const _trCache=new Map();
    const _loadTranslations=(domain)=>{
      if(!_trCache.has(domain)){
        let p=Promise.resolve(null);
        try{ if(typeof this._hass?.loadBackendTranslation==='function') p=Promise.resolve(this._hass.loadBackendTranslation('services',domain)).catch(()=>null); }catch(_){ }
        _trCache.set(domain,p);
      }
      return _trCache.get(domain);
    };
    const _tr=(loc,key)=>{ try{ const v=loc?loc(key):''; return (v&&v!==key)?v:''; }catch(_){ return ''; } };
    // Il campo è supportato dall'entità? (filter.supported_features / filter.attribute)
    const _fieldSupported=(fdesc,st)=>{
      const f=fdesc?.filter; if(!f||!st) return true;
      if(Array.isArray(f.supported_features)&&f.supported_features.length){
        const sf=Number(st.attributes?.supported_features)||0;
        if(!f.supported_features.some(m=>(sf&Number(m))!==0)) return false;
      }
      if(f.attribute&&typeof f.attribute==='object'){
        for(const [attr,vals] of Object.entries(f.attribute)){
          const v=st.attributes?.[attr]; const have=Array.isArray(v)?v:[v];
          if(Array.isArray(vals)&&!vals.some(x=>have.includes(x))) return false;
        }
      }
      return true;
    };
    // Opzioni di un selettore "state" o di un campo *_mode: dai valori ammessi dall'entità.
    const _stateOptions=(fname,sel,st)=>{
      if(!st) return null;
      const attr=sel?.state?.attribute;
      let list=attr?st.attributes?.[`${attr}s`]:null;
      if(!Array.isArray(list)) list=st.attributes?.[`${fname}s`];
      if(!Array.isArray(list)) return null;
      const hide=new Set(sel?.state?.hide_states||['unavailable','unknown']);
      return list.filter(v=>!hide.has(v)).map(v=>({value:v,label:String(v)}));
    };
    const _fmtValue=(v)=> v==null ? '' : (Array.isArray(v) ? v.map(String).join(', ') : (typeof v==='object' ? JSON.stringify(v) : String(v)));
    const _renderServiceFields=(container,fullService,entityId,currentData={})=>{
      container.innerHTML=''; if(!fullService) return;
      const [domain,service]=fullService.split('.');
      const meta=_svcMeta(fullService);
      const st=entityId?this._hass?.states?.[entityId]:null;
      const current=currentData||{};
      const relabel=[];   // [elemento, chiave di traduzione]
      const makeRow=(parent,fname,fdesc)=>{
        const sel=fdesc?.selector||{}; const type=Object.keys(sel)[0]||'';
        const row=document.createElement('div'); row.className='form-row svc-field';
        const id=`svc_field_${fname}_${container.id}`;
        const lab=document.createElement('label'); lab.setAttribute('for',id);
        const labText=document.createElement('span'); labText.textContent=fdesc?.name||fname; lab.appendChild(labText);
        relabel.push([labText,`component.${domain}.services.${service}.fields.${fname}.name`]);
        if(fdesc?.required){ const req=document.createElement('span'); req.className='ct-req'; req.textContent='*'; lab.appendChild(req); }
        row.appendChild(lab);
        const v=current[fname];
        let input, kind='', holder=null;
        if(type==='boolean'){
          input=document.createElement('select'); kind='bool';
          [['',this._t('notSet')],['true',this._t('boolYes')],['false',this._t('boolNo')]].forEach(([val,txt])=>{ const o=document.createElement('option'); o.value=val; o.textContent=txt; input.appendChild(o); });
          if(v===true||v===false) input.value=String(v);
        } else if(type==='select'||type==='state'||(!type&&Array.isArray(st?.attributes?.[`${fname}s`]))){
          let opts;
          if(type==='select'){
            opts=(sel.select?.options||[]).map(o=> (o&&typeof o==='object') ? {value:o.value,label:o.label??String(o.value)} : {value:o,label:String(o)});
          } else {
            opts=_stateOptions(fname,sel,st);
          }
          if(opts && sel.select?.multiple){
            input=document.createElement('div'); input.className='ct-multi'; kind='multi';
            const chosen=new Set((Array.isArray(v)?v:(v!=null?[v]:[])).map(String));
            opts.forEach(o=>{ const l=document.createElement('label'); const cb=document.createElement('input'); cb.type='checkbox'; cb.value=String(o.value); cb.checked=chosen.has(String(o.value)); l.appendChild(cb); const t=document.createElement('span'); t.textContent=o.label; l.appendChild(t); input.appendChild(l);
              if(sel.select?.translation_key) relabel.push([t,`component.${domain}.selector.${sel.select.translation_key}.options.${o.value}`]); });
          } else if(opts){
            input=document.createElement('select'); kind='select';
            const none=document.createElement('option'); none.value=''; none.textContent=this._t('notSet'); input.appendChild(none);
            opts.forEach(o=>{ const op=document.createElement('option'); op.value=String(o.value); op.textContent=o.label; if(typeof o.value==='number') op.dataset.num='1'; input.appendChild(op);
              if(sel.select?.translation_key) relabel.push([op,`component.${domain}.selector.${sel.select.translation_key}.options.${o.value}`]); });
            if(v!=null&&!opts.some(o=>String(o.value)===String(v))){ const op=document.createElement('option'); op.value=String(v); op.textContent=String(v); input.appendChild(op); }
            if(v!=null) input.value=String(v);
          } else {
            input=document.createElement('input'); input.type='text'; input.value=_fmtValue(v);
          }
        } else if(type==='number'){
          input=document.createElement('input'); input.type='number'; kind='num';
          const n=sel.number||{};
          if(n.min!=null) input.min=String(n.min); if(n.max!=null) input.max=String(n.max);
          input.step=(n.step!=null&&n.step!=='any')?String(n.step):'any';
          if(v!=null) input.value=String(v);
          if(n.unit_of_measurement){ holder=document.createElement('div'); holder.className='ct-unit-row'; holder.appendChild(input); const u=document.createElement('span'); u.className='ct-unit'; u.textContent=n.unit_of_measurement; holder.appendChild(u); }
        } else if(type==='color_rgb'){
          input=document.createElement('input'); input.type='text'; kind='list-num'; input.placeholder='255, 180, 100'; input.value=_fmtValue(v);
          const pick=document.createElement('input'); pick.type='color';
          const toHex=(arr)=>'#'+arr.map(x=>Math.max(0,Math.min(255,Number(x)||0)).toString(16).padStart(2,'0')).join('');
          if(Array.isArray(v)&&v.length===3) pick.value=toHex(v);
          pick.addEventListener('input',()=>{ const h=pick.value.replace('#',''); input.value=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)).join(', '); });
          holder=document.createElement('div'); holder.className='ct-rgb'; holder.appendChild(pick); holder.appendChild(input);
        } else if(type==='object'||(type==='text'&&sel.text?.multiline)||type==='template'){
          input=document.createElement('textarea'); kind=(type==='object')?'json':'';
          input.value=(type==='object'&&v!=null&&typeof v==='object')?JSON.stringify(v,null,2):_fmtValue(v);
        } else if(type==='time'){
          input=document.createElement('input'); input.type='time'; input.step='1'; input.value=_fmtValue(v);
        } else if(type==='duration'){
          input=document.createElement('input'); input.type='text'; input.placeholder='00:05:00';
          input.value=(v&&typeof v==='object')?JSON.stringify(v):_fmtValue(v); kind=(v&&typeof v==='object')?'json':'';
        } else if(type==='entity'&&sel.entity?.multiple){
          input=document.createElement('input'); input.type='text'; kind='list-str'; input.value=_fmtValue(v);
        } else {
          // Nessun selettore noto: numero se il nome lo fa pensare, altrimenti testo
          const isNum=!type&&(typeof v==='number'||/temperature|position|volume|brightness|delay|transition|level|percent/.test(fname));
          input=document.createElement('input'); input.type=isNum?'number':'text'; if(isNum){ input.step='any'; kind='num'; }
          if(v!=null&&typeof v==='object'&&!Array.isArray(v)){ input.value=JSON.stringify(v); kind='json'; }
          else { input.value=_fmtValue(v); if(Array.isArray(v)) kind='list-auto'; }
        }
        if(input.tagName!=='DIV') input.id=id;
        input.setAttribute('data-field',fname);
        if(kind) input.dataset.kind=kind;
        if(fdesc?.required) input.dataset.required='1';
        if(fdesc?.example!=null&&!input.placeholder&&'placeholder' in input) input.placeholder=_fmtValue(fdesc.example);
        row.appendChild(holder||input);
        const hintText=[fdesc?.description||'', kind==='json'?this._t('jsonHint'):'', type==='duration'?this._t('durationHint'):''].filter(Boolean).join(' · ');
        if(hintText){ const hint=document.createElement('div'); hint.className='ct-hint'; hint.textContent=hintText; row.appendChild(hint);
          if(fdesc?.description) relabel.push([hint,`component.${domain}.services.${service}.fields.${fname}.description`,hintText.slice((fdesc.description||'').length)]); }
        parent.appendChild(row);
      };
      if(meta?.fields){
        const sections=new Map();
        for(const [fname,fdesc] of Object.entries(meta.fields)){
          if(fdesc&&typeof fdesc==='object'&&fdesc.fields&&!fdesc.selector){
            // Sezione (es. "opzioni avanzate"): campi raccolti in una parte richiudibile
            const det=document.createElement('details'); det.className='ct-more'; if(!fdesc.collapsed) det.open=true;
            const sum=document.createElement('summary'); sum.textContent=this._t('moreOptions'); det.appendChild(sum);
            relabel.push([sum,`component.${domain}.services.${service}.sections.${fname}.name`]);
            sections.set(fname,det);
            for(const [sub,sdesc] of Object.entries(fdesc.fields)){
              if(sub==='entity_id'||!_fieldSupported(sdesc,st)) continue;
              makeRow(det,sub,sdesc);
              if(current[sub]!=null) det.open=true;
            }
            if(det.querySelector('[data-field]')) container.appendChild(det);
            continue;
          }
          if(fname==='entity_id'||!_fieldSupported(fdesc,st)) continue;
          makeRow(container,fname,fdesc);
        }
      }
      // Valori già salvati che l'azione non descrive (più): mostrati per non perderli.
      for(const [fname,v] of Object.entries(current)){
        if(fname==='entity_id') continue;
        if(container.querySelector(`[data-field="${fname}"]`)) continue;
        makeRow(container,fname,{selector:{}, name:fname});
      }
      // Nomi e descrizioni tradotti, appena HA li ha caricati
      _loadTranslations(domain).then(loc=>{
        if(!loc||!container.isConnected) return;
        for(const [el,key,suffix] of relabel){ const t=_tr(loc,key); if(t) el.textContent=t+(suffix||''); }
      });
    };
    // Valori dei campi -> dati dell'azione. errors raccoglie i campi JSON non validi.
    const _collectServiceData=(container,errors=[])=>{
      const data={};
      container.querySelectorAll('[data-field]').forEach(el=>{
        const name=el.getAttribute('data-field'); const kind=el.dataset.kind||'';
        if(kind==='multi'){ const vals=[...el.querySelectorAll('input[type=checkbox]:checked')].map(c=>c.value); if(vals.length) data[name]=vals; return; }
        const raw=(el.value??'').toString();
        if(raw.trim()==='') return;
        if(kind==='bool'){ data[name]=(raw==='true'); return; }
        if(kind==='select'){ const op=el.selectedOptions&&el.selectedOptions[0]; data[name]=(op&&op.dataset.num)?Number(raw):raw; return; }
        if(kind==='num'){ const num=Number(raw); if(Number.isFinite(num)) data[name]=num; return; }
        if(kind==='list-num'){ const arr=raw.split(',').map(x=>Number(x.trim())).filter(n=>Number.isFinite(n)); if(arr.length) data[name]=arr; return; }
        if(kind==='list-str'){ const arr=raw.split(',').map(x=>x.trim()).filter(Boolean); if(arr.length) data[name]=arr; return; }
        if(kind==='list-auto'){
          // Lista mista preservando i numeri (es. rgb_color salvato senza selettore noto)
          const arr=raw.split(',').map(x=>{ const t=x.trim(); const n=Number(t); return (t!==''&&Number.isFinite(n))?n:t; }).filter(x=>x!=='');
          if(arr.length) data[name]=arr; return;
        }
        if(kind==='json'){ try{ data[name]=JSON.parse(raw); }catch(_){ errors.push(name); } return; }
        if(el.type==='number'){ const num=Number(raw); if(Number.isFinite(num)) data[name]=num; return; }
        data[name]=raw.trim();
      });
      return data;
    };
    // Campi obbligatori rimasti vuoti (nomi come mostrati nel dialog)
    const _missingRequired=(container)=>{
      const out=[];
      container.querySelectorAll('[data-field][data-required="1"]').forEach(el=>{
        const empty=(el.dataset.kind==='multi') ? !el.querySelector('input:checked') : !(el.value??'').toString().trim();
        if(empty){ const lab=el.closest('.svc-field')?.querySelector('label span'); out.push(lab?lab.textContent:el.dataset.field); }
      });
      return out;
    };

    const refreshServiceSelects=(opts={preserveSelection:false})=>{
      const domain=_getDomain(getEntityId());
      // Entità cambiata: l'azione scelta resta solo se è del nuovo dominio o se
      // era stata presa apposta da "Altre azioni…"; altrimenti si riparte dal
      // menu del nuovo dominio.
      const keep=(sel)=>{
        const v=sel.value;
        if(!v||v===ACT_MORE||v===ACT_LESS){ sel.dataset.all=''; return ''; }
        if(domain && v.startsWith(domain+'.')){ sel.dataset.all=''; return v; }
        if(sel.dataset.all==='1') return v;
        return '';
      };
      const selStart=opts.preserveSelection?keep(f_service_sel):preSelStart;
      const selEnd=opts.preserveSelection?keep(f_service_sel_end):preSelEnd;
      _populateServiceSelect(f_service_sel,domain,selStart);
      _populateServiceSelect(f_service_sel_end,domain,selEnd);
      const eid=getEntityId();
      _renderServiceFields(svc_fields,f_service_sel.value,eid,f_service_sel.value===preSelStart?preDataStart:{});
      _renderServiceFields(svc_fields_end,f_service_sel_end.value,eid,f_service_sel_end.value===preSelEnd?preDataEnd:{});
    };

    try{ refreshServiceSelects(); }catch(err){ console.error(this._t('errActionSelectorInit'),err); }
    { const onEntityChange=()=>refreshServiceSelects({preserveSelection:true}); row_entity.addEventListener('change',onEntityChange); }
    const onServiceSelect=(selectEl,fields)=>{
      const v=selectEl.value; const eid=getEntityId();
      if(v===ACT_MORE||v===ACT_LESS){
        selectEl.dataset.all = (v===ACT_MORE) ? '1' : '';
        _populateServiceSelect(selectEl,_getDomain(eid),'');
        _renderServiceFields(fields,'',eid,{});
        // Scegliere una voce chiude il menu: lo si riapre subito con il nuovo
        // elenco. Dove il browser non lo consente resta selezionato, pronto.
        try{ selectEl.focus(); }catch(_){ }
        try{ if(typeof selectEl.showPicker==='function') selectEl.showPicker(); }catch(_){ }
        return;
      }
      _renderServiceFields(fields,v,eid,{});
    };
    f_service_sel.addEventListener('change',()=>onServiceSelect(f_service_sel,svc_fields));
    f_service_sel_end.addEventListener('change',()=>onServiceSelect(f_service_sel_end,svc_fields_end));

    const getPlannerId=()=> this._getPlannerId();

// Duplica
const btn_duplicate = content.querySelector('#btn_duplicate_text');
if (btn_duplicate) {
  btn_duplicate.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();

    const eid = getEntityId();

    const startService = (f_service_sel.value || '').trim();
    const startData = _collectServiceData(svc_fields);
    if (eid && _serviceTakesEntity(startService)) startData.entity_id = eid;

    const endService = (f_service_sel_end.value || '').trim();
    const endData = _collectServiceData(svc_fields_end);
    if (eid && endService && _serviceTakesEntity(endService)) endData.entity_id = eid;

    const colorHex = _toHexFromAny(
      f_color.value || this._config.default_color,
      this._config.default_color
    );

    const iconVal = this._sanitizeIcon(getIconValue());
    const dupSlots = collectSlots();

    // --- PATCH: dupPrefill senza ID/UID ---
    const dupPrefill = {
      title: (f_title.value || 'Action').trim(),
      slots: dupSlots.length ? dupSlots : [{ day: 0, start: '08:00' }],
      service: startService,
      service_data: startData,
      color: colorHex,
      ui_color: colorHex,
      enabled: enabledSwitch.checked,
      tags: _tagsToArray(f_tags.value),
      ...(iconVal ? { icon: iconVal } : {})
    };

    if (endService) {
      dupPrefill.end_service = endService;
      dupPrefill.end_service_data = endData;
    }

    // 🔥 PATCH CRITICA: rimuovere ID e UID per evitare sovrascritture
    delete dupPrefill.id;
    delete dupPrefill.uid;

    // Chiudi dialogo e riapri con i dati duplicati
    doClose();
    setTimeout(() => this._openDialog({ prefill: dupPrefill }), 50);
  });
}


    // Salva (ADD/EDIT)
    const doSave=async()=>{
      if(!this._hass) return;
      const eid=getEntityId();
      showError('');
      const serviceStart=(f_service_sel.value||'').trim();
      if(!serviceStart){ showError(this._t('warnNoStartService')); return; }

      if(rowsWithoutDays()){ showError(this._t('errSlotNoDays')); return; }
      const slots=collectSlots();
      if(!slots.length){ showError(this._t('warnNoValidSlots')); return; }

      const endServiceSel=(f_service_sel_end.value||'').trim();
      const missing=[..._missingRequired(svc_fields), ...(endServiceSel?_missingRequired(svc_fields_end):[])];
      if(missing.length){ showError(this._t('errRequiredFields',missing.join(', '))); return; }
      const jsonErrors=[];
      const svcStartData=_collectServiceData(svc_fields,jsonErrors);
      const endDataCollected=endServiceSel?_collectServiceData(svc_fields_end,jsonErrors):{};
      if(jsonErrors.length){ showError(this._t('errInvalidJson',jsonErrors.join(', '))); return; }

      let picked=(f_color&&f_color.value)?String(f_color.value).toLowerCase():'';
      const initial=(f_color?.dataset?.initialHex||'').toLowerCase();
      if(!picked) picked=initial||this._config.default_color;
      const colorHex=_toHexFromAny(picked,this._config.default_color);

      if(eid && _serviceTakesEntity(serviceStart)) svcStartData.entity_id=eid;
      if(serviceStart==='light.turn_on'){
        if(svcStartData.brightness===0) delete svcStartData.brightness;
        if(svcStartData.brightness_pct===0) delete svcStartData.brightness_pct;
      }
      const iconVal=this._sanitizeIcon(getIconValue());
      const payload={
        title:(f_title.value||(existing?.title||existing?.service)||'Action').trim(),
        slots,
        service:serviceStart,
        service_data:svcStartData,
        color:colorHex, ui_color:colorHex,
        enabled: !!enabledSwitch.checked,
        tags: _tagsToArray(f_tags.value),
        ...(iconVal?{icon:iconVal}:{}),
      };
      const endService=(f_service_sel_end.value||'').trim();
      if(endService){
        const endData=endDataCollected; if(eid && _serviceTakesEntity(endService)) endData.entity_id=eid;
        if(endService==='light.turn_on'){
          if(endData.brightness===0) delete endData.brightness;
          if(endData.brightness_pct===0) delete endData.brightness_pct;
        }
        payload.end_service=endService; payload.end_service_data=endData;
      }

      const pid=getPlannerId();
      const svcBase = pid ? { planner_id:pid, ...payload } : payload;

      const ct=this._hass?.services?.chronotask||{};
      const hasUpdate=!!ct.update_rule; const hasAdd=!!ct.add_rule;

      try{
        if(existing && hasUpdate){
          const idInfo=existing?.id||existing?.uid||(f_id.value||null);
          const updatePayload={ ...(svcBase), ...(idInfo?{id:idInfo,rule_id:idInfo,uid:idInfo}:{}) };

          if(idInfo){
            // UPDATE ottimistico multi-slot: il numero di blocchi reali può
            // cambiare (es. da 3 fasce a 1), quindi si riusano posizionalmente
            // i blocchi esistenti per le prime N fasce, se ne creano di nuovi
            // per quelle in più e si rimuovono quelli in eccesso.
            const oldBlocks=Array.from(this._els.overlay.querySelectorAll(
              `.rule[data-real-id="${_cssEscape(String(idInfo))}"]`
            ));
            slots.forEach((slot,i)=>{
              const sv=this._flattenSlot(payload,slot);
              let block=oldBlocks[i];
              if(!block){
                const col=this._ensureDayColumn(sv.day);
                if(col){
                  block=document.createElement('div');
                  block.className='rule';
                  col.appendChild(block);
                  block.addEventListener('click',(ev)=>{ ev.preventDefault(); ev.stopPropagation(); requestAnimationFrame(()=> this._openDialogFresh({ ...payload, id:idInfo, uid:idInfo }, block)); });
                }
              }
              if(block){
                block.dataset.uid=this._uidForSlot(idInfo,i);
                block.dataset.realId=String(idInfo);
                block.dataset.pendingId=String(idInfo);
                block.classList.add('pending');
                this._decorateBlock(block, { ...sv, id:idInfo, uid:idInfo });
              }
            });
            for(let i=slots.length;i<oldBlocks.length;i++){ oldBlocks[i]?.remove(); }
            this._scheduleLanes();

            this._pendingEdits.set(String(idInfo), {
              payload:{...payload, id:idInfo, uid:idInfo},
              kind:'update',
              since: Date.now(),
              until: Date.now() + this._pendingUpdateTTL
            });
            await this._hass.callService('chronotask','update_rule', updatePayload);
            setTimeout(()=> this._scheduleUpdate(), 200);
          } else {
            await this._hass.callService('chronotask','add_rule', svcBase);
            this._renderTempBlocks(payload);
            setTimeout(()=> this._scheduleUpdate(), 200);
          }
        }
        else if(hasAdd){
          await this._hass.callService('chronotask','add_rule', svcBase);
          this._renderTempBlocks(payload);
          setTimeout(()=> this._scheduleUpdate(), 200);
        } else {
          console.error(this._t('errNoServiceToSave'));
        }
      }catch(err){ console.error('ChronoTask save error:', err); }

      doClose();
    };

    const btn_delete=content.querySelector('#btn_delete_text');
    const doDelete=async()=>{
      if(!existing) return;
      const prevText=btn_delete.textContent; btn_delete.disabled=true; btn_delete.textContent=this._t('deleting');

      const pid=getPlannerId();
      const idInfo=existing?.id??existing?.uid??(f_id.value||null);
      if(!idInfo){
        console.warn(this._t('warnNoIdToDelete'));
        btn_delete.disabled=false; btn_delete.textContent=prevText; return;
      }
      const payload= pid ? { planner_id:pid, id:idInfo, rule_id:idInfo, uid:idInfo } : { id:idInfo, rule_id:idInfo, uid:idInfo };

      try{
        // Una regola può avere più blocchi (uno per fascia): rimuovili tutti.
        this._els.overlay.querySelectorAll(`.rule[data-real-id="${_cssEscape(String(idInfo))}"]`).forEach(el=>el.remove());
        this._els.overlay.querySelectorAll(`.rule.temp[data-pending-id="${_cssEscape(String(idInfo))}"]`).forEach(el=>el.remove());
        this._pendingEdits.delete(String(idInfo));
        await this._hass.callService('chronotask','remove_rule', payload);
      } catch(err){
        console.error(this._t('errDeleteFailed'),err);
      } finally {
        btn_delete.disabled=false; btn_delete.textContent=prevText;
      }

      doClose();
      this._scheduleUpdate();
    };
    if(btn_delete) btn_delete.addEventListener('click',(ev)=>{ ev.preventDefault(); ev.stopPropagation(); doDelete(); });

    // Annulla è già collegato in cima alla funzione (vedi
    // doClose/btn_cancel_early): qui resta solo Salva, la cui logica
    // dipende da tutto il setup del form fatto nel frattempo.
    const btn_save=content.querySelector('#btn_save');
    if(btn_save) btn_save.addEventListener('click',(ev)=>{ ev.preventDefault(); ev.stopPropagation(); doSave(); });

    content.addEventListener('keydown',(ev)=>{ if(ev.key==='Enter' && !ev.shiftKey){ ev.preventDefault(); doSave(); } });

    // Init colore
    const fallback=this._config?.default_color||'#5a8e62';
    const base=(existing?(existing.color||existing.ui_color):(prefill?(prefill.color||prefill.ui_color):this._config?.default_color))||fallback;
    const hex=_toHexFromAny(base,fallback);
    try{ f_color.value=hex; }catch(_){ setTimeout(()=>{ try{ f_color.value=hex; }catch(_){ } },0); }
    f_color.dataset.initialHex=hex;

    // Init icon
    if(existing?.icon) setIconValue(existing.icon);
    else if(prefill?.icon) setIconValue(prefill.icon);

    try{
      const eid=getEntityId();
      _renderServiceFields(svc_fields,f_service_sel.value,eid,f_service_sel.value===preSelStart?preDataStart:{});
      _renderServiceFields(svc_fields_end,f_service_sel_end.value,eid,f_service_sel_end.value===preSelEnd?preDataEnd:{});
    }catch(err){ console.error(this._t('errRenderActionFields'),err); }
  }
}

// Editor (unchanged except version and default_color helpers)
class ChronoTaskWeeklyCardEditor extends HTMLElement{
  constructor(){ super(); this._config=undefined; this._dcTimer=null; this._rendered=false; }
  setConfig(config){ const incoming=config||{}; if(!this._config){ this._config=incoming; this._render(); this._rendered=true; return; } this._config=Object.assign({},this._config,incoming); this._applyConfigToUI(); }
  set hass(hass){ this._hass=hass; if(this._formTop) this._formTop.hass=hass; if(this._formBottom){ this._formBottom.hass=hass; this._refreshDomainSelectSchema(); } }
  _t(key,...args){ return _ctT(this._hass,key,...args); }
  _emitConfigChanged(debounced=true){ const fire=()=> this.dispatchEvent(new CustomEvent('config-changed',{ detail:{ config:this._config } })); if(!debounced){ if(this._dcTimer){ clearTimeout(this._dcTimer); this._dcTimer=null; } fire(); return;} if(this._dcTimer) clearTimeout(this._dcTimer); this._dcTimer=setTimeout(()=>{ this._dcTimer=null; fire(); },400); }
  _uniqSorted(arr){ return Array.from(new Set((arr||[]).filter(Boolean))).sort(); }
  _allDomains(){ if(!this._hass) return []; const fromStates=Object.keys(this._hass.states||{}).map(eid=> (typeof eid==='string' && eid.includes('.')) ? eid.split('.')[0] : null); const fromServices=Object.keys(this._hass.services||{}); return this._uniqSorted([...(fromStates||[]), ...(fromServices||[])]); }
  _domainOptions(){ return this._allDomains().map(d=>({ value:d, label:d })); }
  _buildBottomSchema(){ const opts=this._domainOptions(); return [ { name:'entity_include_domains', selector:{ select:{ multiple:true, mode:'dropdown', options:opts } }, label:this._t('includeDomains') }, { name:'entity_exclude_domains', selector:{ select:{ multiple:true, mode:'dropdown', options:opts } }, label:this._t('excludeDomains') }, ]; }
  _refreshDomainSelectSchema(){ if(!this._formBottom) return; const cur=this._formBottom.data||{}; const schema=this._buildBottomSchema(); this._formBottom.schema=schema; this._formBottom.data=Object.assign({},cur,this._config||{}); }
  _applyConfigToUI(){ if(this._formTop&&this._formTop.data){ this._formTop.data=Object.assign({},this._formTop.data,this._config);} if(this._formBottom&&this._formBottom.data){ this._formBottom.data=Object.assign({},this._formBottom.data,this._config);} const picker=this.shadowRoot?.querySelector('#apw_default_color'); const txt=this.shadowRoot?.querySelector('#apw_default_color_text'); if(picker||txt){ const hex=_toHexFromAny(this._config?.default_color||'#5a8e62','#5a8e62'); if(picker && picker.value?.toLowerCase()!==hex) picker.value=hex; if(txt && txt.value?.toLowerCase()!==hex) txt.value=hex; } this._refreshDomainSelectSchema(); }
  _render(){
    if(!this.shadowRoot) this.attachShadow({mode:'open'}); const root=this.shadowRoot; root.innerHTML=''; const wrap=document.createElement('div');
    wrap.innerHTML=`<style>.row{margin:8px 0}.row label{display:block;font-size:12px;opacity:.85;margin:0 0 4px}.inline{display:flex;gap:8px;align-items:center}.inline input[type="color"]{width:48px;height:36px;padding:0;border:none;background:transparent}.full{width:100%}</style>`;
    const initialData=Object.assign({ start_hour:'06:00', end_hour:'22:00', slot_minutes:60, default_color:'#5a8e62' }, this._config||{});
    if(!initialData.rules_entity && initialData.entity) initialData.rules_entity=initialData.entity;
    initialData.default_color=_toHexFromAny(initialData.default_color||'#5a8e62','#5a8e62');
    this._config=initialData;

    if(customElements.get('ha-form')){
      const schemaTop=[ { name:'title', selector:{ text:{} }, label:this._t('title'), optional:true },
        { name:'rules_entity', selector:{ entity:{ domain:'sensor', include_domains:['sensor'], exclude_domains:['calendar'], integration:'chronotask' } }, label:this._t('entityCT'), optional:true },
        { name:'start_hour', selector:{ time:{ show_seconds:false } }, label:this._t('startHour'), optional:true },
        { name:'end_hour', selector:{ time:{ show_seconds:false } }, label:this._t('endHour'), optional:true },
        { name:'slot_minutes', selector:{ select:{ mode:'dropdown', options:[{value:'15',label:this._t('min15')},{value:'30',label:this._t('min30')},{value:'45',label:this._t('min45')},{value:'60',label:this._t('h1')}] } }, label:this._t('slotInterval'), optional:true },
      ];
      const formTop=document.createElement('ha-form');
      formTop.schema=schemaTop; formTop.data=initialData; formTop.hass=this._hass;
      formTop.addEventListener('value-changed',(ev)=>{ ev.stopPropagation(); const detail=ev.detail.value||{}; this._config=Object.assign({},this._config,detail);
        const picker=wrap.querySelector('#apw_default_color'); const txt=wrap.querySelector('#apw_default_color_text');
        if(picker||txt){ const hex=_toHexFromAny(this._config.default_color||'#5a8e62','#5a8e62'); if(picker && picker.value.toLowerCase()!==hex) picker.value=hex; if(txt && txt.value.toLowerCase()!==hex) txt.value=hex; }
        this._emitConfigChanged(true);
      });
      wrap.appendChild(formTop); this._formTop=formTop;

      const colorRow=document.createElement('div');
      colorRow.className='row';
      colorRow.innerHTML=`<label for="apw_default_color">${this._t('defaultColor')}</label>
        <div class="inline">
          <input id="apw_default_color" type="color" class="full" />
          <input id="apw_default_color_text" type="text" class="full" placeholder="${this._t('hexOrName')}" style="max-width:220px;border:1px solid var(--divider-color);border-radius:6px;padding:6px 8px;min-height:36px">
        </div>`;
      wrap.appendChild(colorRow);
      const picker=colorRow.querySelector('#apw_default_color'); const txt=colorRow.querySelector('#apw_default_color_text');
      const initHex=_toHexFromAny(this._config.default_color||'#5a8e62','#5a8e62'); picker.value=initHex; txt.value=initHex;
      const updateColor=(raw)=>{ const norm=_toHexFromAny(raw||picker.value||txt.value||'#5a8e62','#5a8e62'); if(picker.value.toLowerCase()!==norm) picker.value=norm; if(txt.value.toLowerCase()!==norm) txt.value=norm;
        this._config=Object.assign({},this._config,{ default_color:norm });
        if(this._formTop&&this._formTop.data){ this._formTop.data=Object.assign({},this._formTop.data,{ default_color:norm }); }
        if(this._formBottom&&this._formBottom.data){ this._formBottom.data=Object.assign({},this._formBottom.data,{ default_color:norm }); }
        this._emitConfigChanged(false);
      };
      picker.addEventListener('change',()=>updateColor(picker.value));
      txt.addEventListener('change',()=>updateColor(txt.value));
      txt.addEventListener('blur',()=>updateColor(txt.value));
      txt.addEventListener('keyup',(e)=>{ if(e.key==='Enter') updateColor(txt.value); });

      const formBottom=document.createElement('ha-form');
      formBottom.schema=this._buildBottomSchema(); formBottom.data=initialData; formBottom.hass=this._hass;
      formBottom.addEventListener('value-changed',(ev)=>{ ev.stopPropagation(); const detail=ev.detail.value||{}; this._config=Object.assign({},this._config,detail); this._emitConfigChanged(true); });
      wrap.appendChild(formBottom); this._formBottom=formBottom;

      wrap.addEventListener('focusout',(e)=>{ const t=e.target; if(!t) return; if(t.tagName==='INPUT' || t.tagName==='HA-TEXTFIELD'){ this._emitConfigChanged(false); } });
      setTimeout(()=> this._refreshDomainSelectSchema(),0);
    } else {
      const mkRow=(label,id,placeholder='',type='text')=>{ const d=document.createElement('div'); d.className='row'; d.innerHTML=`<label for="${id}">${label}</label><input id="${id}" placeholder="${placeholder}" style="width:100%" type="${type}">`; return d; };
      const title=mkRow(this._t('title'),'f_title',this._t('defaultTitle')); wrap.appendChild(title);

      const colorRow=document.createElement('div');
      colorRow.className='row';
      colorRow.innerHTML=`<label for="apw_default_color">${this._t('defaultColor')}</label>
        <div class="inline">
          <input id="apw_default_color" type="color">
          <input id="apw_default_color_text" type="text" placeholder="${this._t('hexOrName')}" style="max-width:220px;border:1px solid var(--divider-color);border-radius:6px;padding:6px 8px;">
        </div>`;
      wrap.appendChild(colorRow);
      const picker=colorRow.querySelector('#apw_default_color'); const txt=colorRow.querySelector('#apw_default_color_text');
      const initHex=_toHexFromAny(this._config.default_color||'#5a8e62','#5a8e62'); picker.value=initHex; txt.value=initHex;
      const updateColor=(raw)=>{ const norm=_toHexFromAny(raw||picker.value||txt.value||'#5a8e62','#5a8e62'); if(picker.value.toLowerCase()!==norm) picker.value=norm; if(txt.value.toLowerCase()!==norm) txt.value=norm;
        const cfg=Object.assign({},this._config,{ default_color:norm, title: wrap.querySelector('#f_title')?.value||this._config?.title });
        this._config=cfg; this._emitConfigChanged(false);
      };
      picker.addEventListener('change',()=>updateColor(picker.value));
      txt.addEventListener('change',()=>updateColor(txt.value));
      txt.addEventListener('blur',()=>updateColor(txt.value));
      txt.addEventListener('keyup',(e)=>{ if(e.key==='Enter') updateColor(txt.value); });

      let typingTimer=null;
      const onType=()=>{ if(typingTimer) clearTimeout(typingTimer); typingTimer=setTimeout(()=>{ const cfg=Object.assign({},this._config,{ title: wrap.querySelector('#f_title')?.value||this._config?.title }); this._config=cfg; this._emitConfigChanged(false); },350); };
      wrap.querySelector('#f_title')?.addEventListener('input',onType);
    }
    this.shadowRoot.appendChild(wrap);
  }
}

if(!customElements.get('chronotask-weekly-card')) customElements.define('chronotask-weekly-card', ChronoTaskWeeklyCard);
if(!customElements.get('chronotask-weekly-card-editor')) customElements.define('chronotask-weekly-card-editor', ChronoTaskWeeklyCardEditor);

try{
  window.customCards=window.customCards||[];
  const already=window.customCards.some(c=>c?.type==='chronotask-weekly-card');
  if(!already){
    window.customCards.push({
      type:'chronotask-weekly-card',
      name:'ChronoTask Weekly',
      description:'Recurring weekly planner',
      preview:true,
      documentationURL:'https://github.com/andker87/Home-Assistant-ChronoTask'
    });
  }
}catch(_){}
