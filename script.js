/* ═══════════════════════════════════════════════════════
   DSA VISUALVERSE — script.js  (v2)
   Fixed: Tree SVG, Stack/Queue overflow/underflow,
   Subtype-aware node rendering (Singly/Doubly/Circular)
═══════════════════════════════════════════════════════ */
'use strict';

/* ─────────────────── GLOBAL STATE ────────────────────── */
const S = {
  ds: null, type: null, op: null,
  speed: 700,
  maxSize: 8,            // for Stack & Queue
  array: [10,25,4,73,18,56],
  ll: [{v:10},{v:22},{v:5},{v:33}],
  llType: 'singly',      // singly | doubly | circular
  stack: [],
  queue: [],
  ht: null,
  bst: null,
  heap: [], heapType:'max',
  trie: null,
  graph: {verts:[], edges:[]},
};

/* ─────────────────── DS META DATA ───────────────────── */
const META = {
  array:{
    title:'Array', sub:'Linear',
    def:'An array stores elements in contiguous memory locations, allowing O(1) random access by index. Size can be static or dynamic.',
    props:[{l:'Contiguous Memory',a:1},{l:'O(1) Access',a:1},{l:'Zero-Indexed'},{l:'Homogeneous'}],
    types:['1D Static Array','Dynamic Array','2D Array','Multi-dim Array'],
    ops:['Insert','Delete','Search','Update','Traverse'],
    cx:[{o:'Access',b:'O(1)',c:'green'},{o:'Search',b:'O(n)',c:'orange'},{o:'Insert (end)',b:'O(1)',c:'green'},{o:'Insert (mid)',b:'O(n)',c:'orange'},{o:'Delete',b:'O(n)',c:'orange'}],
    rw:[{i:'🎓',t:'Student records'},{i:'🖼️',t:'Image pixels'},{i:'📊',t:'Spreadsheet cells'}],
  },
  linkedlist:{
    title:'Linked List', sub:'Linear',
    def:'A linked list is a sequence of nodes where each node stores data and a pointer to the next (and previous in doubly) node. Memory is allocated dynamically.',
    props:[{l:'Dynamic Size',a:1},{l:'O(1) Head Insert',a:1},{l:'No random access'},{l:'Extra pointer overhead'}],
    types:['Singly Linked List','Doubly Linked List','Circular Linked List'],
    ops:['Insert at Head','Insert at Tail','Insert at Position','Delete by Value','Search','Traverse'],
    cx:[{o:'Access',b:'O(n)',c:'orange'},{o:'Search',b:'O(n)',c:'orange'},{o:'Insert Head',b:'O(1)',c:'green'},{o:'Insert Tail',b:'O(n)',c:'orange'},{o:'Delete',b:'O(n)',c:'orange'}],
    rw:[{i:'🌐',t:'Browser history'},{i:'📝',t:'Undo/Redo'},{i:'🎵',t:'Music playlist'}],
  },
  stack:{
    title:'Stack', sub:'Linear',
    def:'A stack is a Last-In-First-Out (LIFO) structure. Elements are pushed and popped only from the top. Overflow occurs when pushing beyond capacity; underflow when popping from empty stack.',
    props:[{l:'LIFO',a:1},{l:'O(1) Push/Pop',a:1},{l:'Top pointer'},{l:'Overflow / Underflow'}],
    types:['Array-based Stack','Linked List Stack'],
    ops:['Push','Pop','Peek','isEmpty'],
    cx:[{o:'Push',b:'O(1)',c:'green'},{o:'Pop',b:'O(1)',c:'green'},{o:'Peek',b:'O(1)',c:'green'},{o:'Search',b:'O(n)',c:'orange'}],
    rw:[{i:'↩️',t:'Undo operations'},{i:'🔢',t:'Expression eval'},{i:'🧭',t:'DFS traversal'}],
  },
  queue:{
    title:'Queue', sub:'Linear',
    def:'A queue is a First-In-First-Out (FIFO) structure. Elements enqueue at the rear and dequeue from the front. Overflow when full; underflow when empty.',
    props:[{l:'FIFO',a:1},{l:'O(1) Enqueue/Dequeue',a:1},{l:'Front & Rear pointers'},{l:'Overflow / Underflow'}],
    types:['Simple Queue','Circular Queue','Priority Queue','Deque'],
    ops:['Enqueue','Dequeue','Peek Front','isEmpty'],
    cx:[{o:'Enqueue',b:'O(1)',c:'green'},{o:'Dequeue',b:'O(1)',c:'green'},{o:'Peek',b:'O(1)',c:'green'},{o:'Search',b:'O(n)',c:'orange'}],
    rw:[{i:'🎫',t:'Ticket booking'},{i:'🖨️',t:'Print spooler'},{i:'📡',t:'BFS traversal'}],
  },
  hashtable:{
    title:'Hash Table', sub:'Non-Linear',
    def:'A hash table maps keys to values using a hash function to compute bucket indices. Average O(1) ops with separate chaining for collision handling.',
    props:[{l:'O(1) Average',a:1},{l:'Key-Value Pairs',a:1},{l:'Collision Handling'},{l:'Load Factor'}],
    types:['Separate Chaining','Open Addressing'],
    ops:['Insert','Search','Delete','Display All'],
    cx:[{o:'Insert avg',b:'O(1)',c:'green'},{o:'Search avg',b:'O(1)',c:'green'},{o:'Delete avg',b:'O(1)',c:'green'},{o:'Worst case',b:'O(n)',c:'orange'}],
    rw:[{i:'⚡',t:'Caching'},{i:'🔑',t:'Dictionaries'},{i:'🗃️',t:'DB index'}],
  },
  tree:{
    title:'Binary Search Tree', sub:'Non-Linear',
    def:'A BST is a binary tree where each node\'s left subtree has only smaller values and right subtree only larger values, enabling O(log n) average operations.',
    props:[{l:'Ordered',a:1},{l:'O(log n) avg',a:1},{l:'Inorder = sorted'},{l:'Recursive structure'}],
    types:['Binary Tree','BST','AVL Tree','Red-Black Tree'],
    ops:['Insert','Delete','Search','Inorder','Preorder','Postorder','Level Order'],
    cx:[{o:'Search avg',b:'O(log n)',c:'blue'},{o:'Insert avg',b:'O(log n)',c:'blue'},{o:'Delete avg',b:'O(log n)',c:'blue'},{o:'Worst case',b:'O(n)',c:'orange'}],
    rw:[{i:'📂',t:'File systems'},{i:'🔍',t:'Search engines'},{i:'📖',t:'Dictionaries'}],
  },
  heap:{
    title:'Heap', sub:'Non-Linear',
    def:'A heap is a complete binary tree satisfying the heap property: max-heap → parent ≥ children; min-heap → parent ≤ children. Backed by an array.',
    props:[{l:'Complete BT',a:1},{l:'O(log n) ops',a:1},{l:'O(1) peek root'},{l:'Array-backed'}],
    types:['Max Heap','Min Heap'],
    ops:['Insert','Delete Root','Build Heap','Peek Root'],
    cx:[{o:'Insert',b:'O(log n)',c:'blue'},{o:'Delete',b:'O(log n)',c:'blue'},{o:'Peek root',b:'O(1)',c:'green'},{o:'Build heap',b:'O(n)',c:'orange'}],
    rw:[{i:'⚙️',t:'CPU scheduling'},{i:'🔢',t:'Priority queue'},{i:'📊',t:'HeapSort'}],
  },
  trie:{
    title:'Trie', sub:'Non-Linear',
    def:'A trie (prefix tree) stores strings character-by-character. Each node is a character; O(m) insert/search where m = word length. Perfect for autocomplete.',
    props:[{l:'Prefix-based',a:1},{l:'O(m) ops',a:1},{l:'Common prefix sharing'}],
    types:['Standard Trie','Compressed Trie'],
    ops:['Insert Word','Search Word','Delete Word','Prefix Search'],
    cx:[{o:'Insert',b:'O(m)',c:'blue'},{o:'Search',b:'O(m)',c:'blue'},{o:'Prefix',b:'O(m)',c:'blue'},{o:'Delete',b:'O(m)',c:'blue'}],
    rw:[{i:'🔎',t:'Autocomplete'},{i:'📱',t:'T9 keyboard'},{i:'🧩',t:'Spell checker'}],
  },
  graph:{
    title:'Graph', sub:'Non-Linear',
    def:'A graph consists of vertices and edges modeling networks. Can be directed/undirected, weighted/unweighted. BFS and DFS are primary traversal algorithms.',
    props:[{l:'V+E structure',a:1},{l:'Directed/Undirected',a:1},{l:'Weighted/Unweighted'},{l:'Adj list/matrix'}],
    types:['Directed','Undirected','Weighted','DAG'],
    ops:['Add Vertex','Add Edge','Remove Edge','BFS','DFS'],
    cx:[{o:'Add vertex',b:'O(1)',c:'green'},{o:'Add edge',b:'O(1)',c:'green'},{o:'BFS/DFS',b:'O(V+E)',c:'orange'},{o:'Dijkstra',b:'O(E log V)',c:'blue'}],
    rw:[{i:'🗺️',t:'Google Maps'},{i:'👥',t:'Social network'},{i:'🌐',t:'Internet routing'}],
  },
};

/* ═════════════════════════════════════════════
   INIT
═════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded',()=>{
  initNav(); initSidebar(); initTheme(); initHeroCanvas();
  buildRoadmap(); buildComplexityGrid(); buildCompareSelects();
  document.getElementById('ctrlReset').addEventListener('click',()=>{ if(S.ds) loadDS(S.ds); });
  document.getElementById('ctrlSpeed').addEventListener('change',e=>{ S.speed=+e.target.value; });
  document.getElementById('sidebarToggle').addEventListener('click',()=>{ document.getElementById('sidebar').classList.toggle('collapsed'); });
  showPage('home');
});

/* ═════════════════════════════════════════════
   NAVIGATION
═════════════════════════════════════════════ */
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
  const pg=document.getElementById('page-'+name);
  if(pg) pg.classList.remove('hidden');
  document.querySelectorAll('.nav-link').forEach(l=>l.classList.toggle('active',l.dataset.page===name));
}
function initNav(){
  document.querySelectorAll('.nav-link').forEach(l=>{
    l.addEventListener('click',e=>{e.preventDefault();showPage(l.dataset.page);});
  });
}
function initSidebar(){
  document.querySelectorAll('.ds-btn').forEach(b=>{
    b.addEventListener('click',()=>loadDS(b.dataset.ds));
  });
}
function initTheme(){
  document.getElementById('themeToggle').addEventListener('click',()=>{
    const dark=document.body.dataset.theme==='dark';
    document.body.dataset.theme=dark?'light':'dark';
    document.querySelector('.theme-icon').textContent=dark?'☀️':'🌙';
    if(S.ds) renderViz();
  });
}

/* ═════════════════════════════════════════════
   LOAD DS
═════════════════════════════════════════════ */
function loadDS(key){
  if(!META[key]) return;
  S.ds=key; S.op=null;
  // reset state
  if(key==='array')     S.array=[10,25,4,73,18,56];
  if(key==='linkedlist'){S.ll=[{v:10},{v:22},{v:5},{v:33}]; S.llType='singly';}
  if(key==='stack')     {S.stack=[]; S.maxSize=8;}
  if(key==='queue')     {S.queue=[]; S.maxSize=8;}
  if(key==='hashtable') S.ht=new HashTable(10);
  if(key==='tree')      {S.bst=new BST();[30,15,50,10,20,40,70].forEach(v=>S.bst.insert(v));}
  if(key==='heap')      {S.heap=[]; S.heapType='max'; [50,30,40,10,20,35,8].forEach(v=>heapInsert(v));}
  if(key==='trie')      {S.trie=new Trie();['apple','app','application','bat','ball'].forEach(w=>S.trie.insert(w));}
  if(key==='graph')     {S.graph={verts:[],edges:[]};seedGraph();}

  showPage('ds');
  const m=META[key];
  document.getElementById('moduleTitle').textContent=m.title;
  document.getElementById('moduleSubtitle').textContent=m.sub+' Data Structure';
  document.getElementById('defText').textContent=m.def;
  document.getElementById('defProps').innerHTML=m.props.map(p=>`<span class="prop-badge${p.a?' accent':''}">${p.l}</span>`).join('');

  // Types
  S.type=m.types[0];
  document.getElementById('typesList').innerHTML=m.types.map((t,i)=>
    `<button class="type-btn${i===0?' active':''}" onclick="selectType('${t.replace(/'/g,"\\'")}',this)">${t}</button>`
  ).join('');

  // Complexity
  document.getElementById('complexityMini').innerHTML=`<h4>Complexity</h4><div class="cx-rows">${
    m.cx.map(c=>`<div class="cx-row"><span class="cx-op">${c.o}</span><span class="cx-badge ${c.c}">${c.b}</span></div>`).join('')
  }</div>`;

  // Real world
  document.getElementById('realworldCard').innerHTML=`<h4>Real World Uses</h4><div class="rw-items">${
    m.rw.map(r=>`<div class="rw-item"><span>${r.i}</span><span>${r.t}</span></div>`).join('')
  }</div>`;

  // Size bar for stack / queue
  const sizeBar=document.getElementById('sizeBar');
  sizeBar.style.display=(key==='stack'||key==='queue')?'flex':'none';
  updateSizeInfo();

  buildOpsTabs(key,m.ops);
  document.querySelectorAll('.ds-btn').forEach(b=>b.classList.toggle('active',b.dataset.ds===key));
  renderViz();
  setLog('Ready — select an operation below.','info');
}

function selectType(type,btn){
  S.type=type;
  document.querySelectorAll('.type-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  // linked list node shape
  if(S.ds==='linkedlist'){
    if(type==='Singly Linked List') S.llType='singly';
    else if(type==='Doubly Linked List') S.llType='doubly';
    else if(type==='Circular Linked List') S.llType='circular';
    renderViz();
    setLog(`Switched to ${type}. Node shape updated.`,'info');
  }
  // heap type
  if(S.ds==='heap'){
    S.heapType=type==='Min Heap'?'min':'max';
    S.heap=[]; [50,30,40,10,20,35,8].forEach(v=>heapInsert(v));
    renderViz();
    setLog(`Switched to ${type}.`,'info');
  }
}

function applyMaxSize(){
  const v=parseInt(document.getElementById('sizeInput').value)||8;
  S.maxSize=Math.max(1,Math.min(20,v));
  updateSizeInfo();
  renderViz();
  setLog(`Max size set to ${S.maxSize}.`,'info');
}
function updateSizeInfo(){
  const el=document.getElementById('sizeInfo');
  if(!el) return;
  if(S.ds==='stack') el.textContent=`${S.stack.length}/${S.maxSize} used`;
  else if(S.ds==='queue') el.textContent=`${S.queue.length}/${S.maxSize} used`;
  else el.textContent='';
}

/* ═════════════════════════════════════════════
   OPS TABS
═════════════════════════════════════════════ */
function buildOpsTabs(key,ops){
  const el=document.getElementById('opsTabs');
  el.innerHTML=ops.map((op,i)=>
    `<button class="op-tab${i===0?' active':''}" onclick="selectOp('${op}',this)">${op}</button>`
  ).join('');
  selectOp(ops[0],el.children[0]);
}
function selectOp(op,btn){
  S.op=op;
  document.querySelectorAll('.op-tab').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  buildForm(S.ds,op);
  clearResult();
}

/* ═════════════════════════════════════════════
   FORM BUILDER
═════════════════════════════════════════════ */
function inp(label,id,ph,type='text'){
  return `<div class="form-row"><label class="form-label" for="${id}">${label}</label><input class="form-input" id="${id}" type="${type}" placeholder="${ph}"/></div>`;
}
function runBtn(label){return `<div class="form-row"><button class="form-btn" onclick="execOp()">${label}</button></div>`;}

function buildForm(ds,op){
  const f=document.getElementById('opsForm');
  f.innerHTML='';
  let h='';
  if(ds==='array'){
    if(op==='Insert') h=inp('Value','aVal','e.g. 42')+inp('Index (optional)','aIdx','blank = end','number')+runBtn('Insert');
    else if(op==='Delete') h=inp('Index','aIdx','0 … '+(S.array.length-1),'number')+runBtn('Delete');
    else if(op==='Search') h=inp('Value','aVal','e.g. 25')+runBtn('Search');
    else if(op==='Update') h=inp('Index','aIdx','0 … '+(S.array.length-1),'number')+inp('New Value','aVal','e.g. 99')+runBtn('Update');
    else h=runBtn('Traverse All');
  } else if(ds==='linkedlist'){
    if(op==='Insert at Head') h=inp('Value','lVal','e.g. 7')+runBtn('Insert at Head');
    else if(op==='Insert at Tail') h=inp('Value','lVal','e.g. 7')+runBtn('Insert at Tail');
    else if(op==='Insert at Position') h=inp('Value','lVal','e.g. 7')+inp('Position','lPos','0 … '+S.ll.length,'number')+runBtn('Insert');
    else if(op==='Delete by Value') h=inp('Value to delete','lVal','e.g. 22')+runBtn('Delete');
    else if(op==='Search') h=inp('Value','lVal','e.g. 10')+runBtn('Search');
    else h=runBtn('Traverse');
  } else if(ds==='stack'){
    if(op==='Push') h=inp('Value','stVal','e.g. 42')+runBtn('Push');
    else if(op==='Pop') h=runBtn('Pop');
    else if(op==='Peek') h=runBtn('Peek Top');
    else h=runBtn('Check isEmpty');
  } else if(ds==='queue'){
    if(op==='Enqueue') h=inp('Value','qVal','e.g. 7')+runBtn('Enqueue');
    else if(op==='Dequeue') h=runBtn('Dequeue');
    else if(op==='Peek Front') h=runBtn('Peek Front');
    else h=runBtn('Check isEmpty');
  } else if(ds==='hashtable'){
    if(op==='Insert') h=inp('Key','hKey','e.g. name')+inp('Value','hVal','e.g. Alice')+runBtn('Insert');
    else if(op==='Search') h=inp('Key','hKey','e.g. name')+runBtn('Search');
    else if(op==='Delete') h=inp('Key','hKey','e.g. name')+runBtn('Delete');
    else h=runBtn('Display All');
  } else if(ds==='tree'){
    if(op==='Insert'||op==='Delete'||op==='Search') h=inp('Value','tVal','e.g. 45','number')+runBtn(op);
    else h=runBtn('Run '+op);
  } else if(ds==='heap'){
    if(op==='Insert') h=inp('Value','hpVal','e.g. 30','number')+runBtn('Insert');
    else if(op==='Delete Root') h=runBtn('Delete Root');
    else if(op==='Build Heap') h=inp('Values (space-separated)','hpVals','e.g. 5 3 8 1')+runBtn('Build Heap');
    else h=runBtn('Peek Root');
  } else if(ds==='trie'){
    h=inp('Word','trWord','e.g. apple')+runBtn(op);
  } else if(ds==='graph'){
    if(op==='Add Vertex') h=inp('Vertex name','gV','e.g. A')+runBtn('Add Vertex');
    else if(op==='Add Edge') h=inp('From','gFrom','e.g. A')+inp('To','gTo','e.g. B')+runBtn('Add Edge');
    else if(op==='Remove Edge') h=inp('From','gFrom','e.g. A')+inp('To','gTo','e.g. B')+runBtn('Remove Edge');
    else h=inp('Start vertex','gStart','e.g. A')+runBtn('Run '+op);
  }
  f.innerHTML=h;
}

/* ═════════════════════════════════════════════
   EXECUTE OPERATIONS
═════════════════════════════════════════════ */
function execOp(){
  const ds=S.ds, op=S.op;
  clearResult();

  /* ── ARRAY ── */
  if(ds==='array'){
    const v=g('aVal'), idx=g('aIdx');
    if(op==='Insert'){
      if(!v) return err('Enter a value.');
      const n=Number(v); if(isNaN(n)) return err('Value must be a number.');
      if(idx===''){
        S.array.push(n); renderViz(); highlight2d(`arr-${S.array.length-1}`,'inserted');
        ok(`${n} inserted at index ${S.array.length-1}.`);
        setLog(`Inserted ${n} at index ${S.array.length-1}.`,'success');
      } else {
        const i=parseInt(idx);
        if(isNaN(i)||i<0||i>S.array.length) return err(`Index out of range. Valid: 0 to ${S.array.length}.`);
        S.array.splice(i,0,n); renderViz(); highlight2d('arr-'+i,'inserted');
        ok(`${n} inserted at index ${i}.`);
        setLog(`Inserted ${n} at index ${i}.`,'success');
      }
    } else if(op==='Delete'){
      if(idx==='') return err('Enter an index.');
      const i=parseInt(idx);
      if(isNaN(i)||i<0||i>=S.array.length) return err(`Index not found. Valid: 0 to ${S.array.length-1}.`);
      const rem=S.array[i]; highlight2d('arr-'+i,'deleted');
      setTimeout(()=>{S.array.splice(i,1);renderViz();},S.speed*0.6);
      ok(`Element ${rem} deleted from index ${i}.`);
      setLog(`Deleted ${rem} from index ${i}.`,'success');
    } else if(op==='Search'){
      if(!v) return err('Enter a value.');
      const n=Number(v); const i=S.array.indexOf(n);
      if(i===-1){err(`Element ${n} not found in array.`);setLog(`${n} not found.`,'error');}
      else{traverseTo(i,'found');ok(`Element ${n} found at index ${i}.`);setLog(`Found ${n} at index ${i}.`,'success');}
    } else if(op==='Update'){
      const i=parseInt(idx);
      if(isNaN(i)||i<0||i>=S.array.length) return err(`Index not found. Valid: 0 to ${S.array.length-1}.`);
      if(!v||isNaN(Number(v))) return err('Enter a valid new value.');
      const old=S.array[i]; S.array[i]=Number(v); renderViz(); highlight2d('arr-'+i,'highlight');
      ok(`Index ${i} updated: ${old} → ${Number(v)}.`);
      setLog(`Updated index ${i}: ${old} → ${Number(v)}.`,'success');
    } else if(op==='Traverse'){
      traverseAll(); ok(`Array: [${S.array.join(', ')}]`); setLog('Traversing…','info');
    }
  }

  /* ── LINKED LIST ── */
  else if(ds==='linkedlist'){
    const v=g('lVal'), n=Number(v);
    if(op==='Insert at Head'){
      if(!v||isNaN(n)) return err('Enter a valid number.');
      S.ll.unshift({v:n}); renderViz(); highlightLL(0);
      ok(`${n} inserted at head.`); setLog(`Inserted ${n} at head.`,'success');
    } else if(op==='Insert at Tail'){
      if(!v||isNaN(n)) return err('Enter a valid number.');
      S.ll.push({v:n}); renderViz(); highlightLL(S.ll.length-1);
      ok(`${n} inserted at tail.`); setLog(`Inserted ${n} at tail.`,'success');
    } else if(op==='Insert at Position'){
      if(!v||isNaN(n)) return err('Enter a valid number.');
      const pos=parseInt(g('lPos'));
      if(isNaN(pos)||pos<0||pos>S.ll.length) return err(`Invalid position. Valid: 0 to ${S.ll.length}.`);
      S.ll.splice(pos,0,{v:n}); renderViz(); highlightLL(pos);
      ok(`${n} inserted at position ${pos}.`);
    } else if(op==='Delete by Value'){
      if(!v||isNaN(n)) return err('Enter a value to delete.');
      const i=S.ll.findIndex(nd=>nd.v===n);
      if(i===-1) return err(`Element ${n} not found.`);
      S.ll.splice(i,1); renderViz();
      ok(`Node ${n} deleted.`); setLog(`Deleted node ${n}.`,'success');
    } else if(op==='Search'){
      if(!v||isNaN(n)) return err('Enter a value to search.');
      const i=S.ll.findIndex(nd=>nd.v===n);
      if(i===-1){err(`Element ${n} not found.`);setLog(`${n} not found.`,'error');}
      else{animLLTraverse(i);ok(`Found ${n} at position ${i}.`);setLog(`Found ${n} at position ${i}.`,'success');}
    } else {
      animLLTraverse(S.ll.length-1);
      ok(`List: ${S.ll.map(nd=>nd.v).join(' → ')}${S.llType==='circular'?' → (head)':' → null'}`);
      setLog('Traversing list…','info');
    }
  }

  /* ── STACK ── */
  else if(ds==='stack'){
    if(op==='Push'){
      const v=g('stVal'); if(!v||isNaN(Number(v))) return err('Enter a valid number.');
      if(S.stack.length>=S.maxSize){
        err(`Stack Overflow! Cannot push ${v} — stack is full (max ${S.maxSize}).`);
        setLog(`⚠ STACK OVERFLOW — max size ${S.maxSize} reached.`,'error');
        return;
      }
      S.stack.push(Number(v)); renderViz(); updateSizeInfo();
      ok(`${v} pushed. Stack: [${S.stack.join(', ')}]`);
      setLog(`Pushed ${v}. Size: ${S.stack.length}/${S.maxSize}.`,'success');
    } else if(op==='Pop'){
      if(S.stack.length===0){
        err('Stack Underflow! Stack is empty — nothing to pop.');
        setLog('⚠ STACK UNDERFLOW — stack is empty.','error');
        return;
      }
      const top=S.stack.pop(); renderViz(); updateSizeInfo();
      ok(`Popped: ${top}. Stack size: ${S.stack.length}/${S.maxSize}.`);
      setLog(`Popped ${top}.`,'success');
    } else if(op==='Peek'){
      if(S.stack.length===0) return err('Stack is empty.');
      const top=S.stack[S.stack.length-1];
      ok(`Top element: ${top}`); setLog(`Peek → ${top}`,'info');
    } else {
      const empty=S.stack.length===0;
      ok(empty?'Stack is EMPTY.':'Stack is NOT empty. Size: '+S.stack.length);
    }
  }

  /* ── QUEUE ── */
  else if(ds==='queue'){
    if(op==='Enqueue'){
      const v=g('qVal'); if(!v||isNaN(Number(v))) return err('Enter a valid number.');
      if(S.queue.length>=S.maxSize){
        err(`Queue Overflow! Cannot enqueue ${v} — queue is full (max ${S.maxSize}).`);
        setLog(`⚠ QUEUE OVERFLOW — max size ${S.maxSize} reached.`,'error');
        return;
      }
      S.queue.push(Number(v)); renderViz(); updateSizeInfo();
      ok(`${v} enqueued. Queue size: ${S.queue.length}/${S.maxSize}.`);
      setLog(`Enqueued ${v}. Rear = ${S.queue[S.queue.length-1]}.`,'success');
    } else if(op==='Dequeue'){
      if(S.queue.length===0){
        err('Queue Underflow! Queue is empty — nothing to dequeue.');
        setLog('⚠ QUEUE UNDERFLOW — queue is empty.','error');
        return;
      }
      const front=S.queue.shift(); renderViz(); updateSizeInfo();
      ok(`Dequeued: ${front}. Queue size: ${S.queue.length}/${S.maxSize}.`);
      setLog(`Dequeued ${front}.`,'success');
    } else if(op==='Peek Front'){
      if(S.queue.length===0) return err('Queue is empty.');
      ok(`Front element: ${S.queue[0]}`); setLog(`Peek → ${S.queue[0]}`,'info');
    } else {
      ok(S.queue.length===0?'Queue is EMPTY.':'Queue is NOT empty. Size: '+S.queue.length);
    }
  }

  /* ── HASH TABLE ── */
  else if(ds==='hashtable'){
    const key=g('hKey'), val=g('hVal');
    if(op==='Insert'){
      if(!key) return err('Key cannot be empty.');
      S.ht.insert(key,val); renderViz();
      ok(`"${key}":"${val}" stored at bucket ${S.ht.hash(key)}.`);
      setLog(`Inserted "${key}" → bucket ${S.ht.hash(key)}.`,'success');
    } else if(op==='Search'){
      if(!key) return err('Enter a key.');
      const res=S.ht.search(key);
      if(res===undefined){err(`Key "${key}" not found.`);setLog(`"${key}" not found.`,'error');}
      else{ok(`Found: "${key}" : "${res}"`);highlightBucket(S.ht.hash(key));setLog(`Found "${key}".`,'success');}
    } else if(op==='Delete'){
      if(!key) return err('Enter a key.');
      const ok2=S.ht.delete(key); renderViz();
      if(!ok2) err(`Key "${key}" not found.`);
      else{ok(`"${key}" deleted.`);setLog(`Deleted "${key}".`,'success');}
    } else {
      renderViz(); ok(`${S.ht.size()} entries in ${S.ht.capacity} buckets.`);
    }
  }

  /* ── TREE ── */
  else if(ds==='tree'){
    const v=parseInt(g('tVal'));
    if(op==='Insert'){
      if(isNaN(v)) return err('Enter a valid number.');
      S.bst.insert(v); renderViz(); highlightTreeNode(v);
      ok(`${v} inserted. Tree height: ${S.bst.height()}.`);
      setLog(`Inserted ${v}.`,'success');
    } else if(op==='Delete'){
      if(isNaN(v)) return err('Enter a valid number.');
      if(!S.bst.search(v)) return err(`${v} not found in tree.`);
      S.bst.delete(v); renderViz();
      ok(`${v} deleted.`); setLog(`Deleted ${v}.`,'success');
    } else if(op==='Search'){
      if(isNaN(v)) return err('Enter a valid number.');
      const found=S.bst.search(v);
      if(found){ok(`✓ ${v} found in BST.`);highlightTreeNode(v);setLog(`Found ${v}.`,'success');}
      else{err(`${v} not found.`);setLog(`${v} not found.`,'error');}
    } else {
      let seq=[];
      if(op==='Inorder') seq=S.bst.inorder();
      else if(op==='Preorder') seq=S.bst.preorder();
      else if(op==='Postorder') seq=S.bst.postorder();
      else if(op==='Level Order') seq=S.bst.levelOrder();
      animTreeTraversal(seq);
      ok(`${op}: [${seq.join(', ')}]`); setLog(op+' traversal started.','info');
    }
  }

  /* ── HEAP ── */
  else if(ds==='heap'){
    if(op==='Insert'){
      const v=parseInt(g('hpVal')); if(isNaN(v)) return err('Enter a number.');
      const idx=heapInsert(v); renderViz(); highlightHeapNode(idx);
      ok(`${v} inserted. Root: ${S.heap[0]}.`); setLog(`Inserted ${v}.`,'success');
    } else if(op==='Delete Root'){
      if(!S.heap.length) return err('Heap is empty.');
      const r=heapDelRoot(); renderViz(); if(S.heap.length) highlightHeapNode(0);
      ok(`Root ${r} deleted. New root: ${S.heap[0]||'—'}.`); setLog(`Deleted root ${r}.`,'success');
    } else if(op==='Build Heap'){
      const raw=g('hpVals');
      if(!raw) return err('Enter space-separated numbers.');
      const nums=raw.split(/\s+/).map(Number).filter(n=>!isNaN(n));
      S.heap=[...nums];
      for(let i=Math.floor(S.heap.length/2)-1;i>=0;i--) heapify(i);
      renderViz(); if(S.heap.length) highlightHeapNode(0);
      ok(`Heap built: [${S.heap.join(', ')}]. Root: ${S.heap[0]}.`);
    } else {
      if(!S.heap.length) return err('Heap is empty.');
      highlightHeapNode(0);
      ok(`Root (${S.heapType==='max'?'Max':'Min'}): ${S.heap[0]}`);
    }
  }

  /* ── TRIE ── */
  else if(ds==='trie'){
    const word=g('trWord').toLowerCase().trim();
    if(!word) return err('Enter a word.');
    if(op==='Insert Word'){
      S.trie.insert(word); renderViz(); highlightTrieNode(word);
      ok(`"${word}" inserted.`); setLog(`Inserted "${word}".`,'success');
    } else if(op==='Search Word'){
      const f=S.trie.search(word);
      if(f){ok(`✓ "${word}" found.`);animTrieTraverse(word);setLog(`Found "${word}".`,'success');}
      else{err(`"${word}" not found.`);setLog(`"${word}" not found.`,'error');}
    } else if(op==='Delete Word'){
      const ok2=S.trie.delete(word); renderViz();
      if(!ok2) err(`"${word}" not found.`);
      else{ok(`"${word}" deleted.`);setLog(`Deleted "${word}".`,'success');}
    } else {
      const res=S.trie.prefixSearch(word);
      if(!res.length) err(`No words with prefix "${word}".`);
      else { ok(`Words with prefix "${word}": ${res.join(', ')}`); animTrieTraverse(word); }
    }
  }

  /* ── GRAPH ── */
  else if(ds==='graph'){
    const v=g('gV')&&g('gV').toUpperCase();
    const from=g('gFrom')&&g('gFrom').toUpperCase();
    const to=g('gTo')&&g('gTo').toUpperCase();
    const start=g('gStart')&&g('gStart').toUpperCase();

    if(op==='Add Vertex'){
      if(!v) return err('Enter a vertex name.');
      if(S.graph.verts.find(n=>n.name===v)) return err(`Vertex "${v}" already exists.`);
      const angle=Math.random()*Math.PI*2, r=70+Math.random()*65;
      S.graph.verts.push({name:v, x:190+Math.cos(angle)*r, y:155+Math.sin(angle)*r});
      drawGraph(); ok(`Vertex "${v}" added.`); setLog(`Added vertex ${v}.`,'success');
    } else if(op==='Add Edge'){
      if(!from||!to) return err('Enter both vertices.');
      if(!S.graph.verts.find(n=>n.name===from)) return err(`Vertex "${from}" not found.`);
      if(!S.graph.verts.find(n=>n.name===to)) return err(`Vertex "${to}" not found.`);
      if(S.graph.edges.find(e=>e.from===from&&e.to===to)) return err('Edge already exists.');
      S.graph.edges.push({from,to}); drawGraph();
      ok(`Edge ${from} → ${to} added.`); setLog(`Added edge ${from}→${to}.`,'success');
    } else if(op==='Remove Edge'){
      const i=S.graph.edges.findIndex(e=>e.from===from&&e.to===to);
      if(i===-1) return err(`Edge ${from}→${to} not found.`);
      S.graph.edges.splice(i,1); drawGraph();
      ok(`Edge ${from}→${to} removed.`);
    } else if(op==='BFS'){
      if(!start) return err('Enter a start vertex.');
      if(!S.graph.verts.find(n=>n.name===start)) return err(`Vertex "${start}" not found.`);
      const order=graphBFS(start);
      ok(`BFS: ${order.join(' → ')}`); setLog(`BFS from ${start}.`,'success');
      animGraph(order);
    } else if(op==='DFS'){
      if(!start) return err('Enter a start vertex.');
      if(!S.graph.verts.find(n=>n.name===start)) return err(`Vertex "${start}" not found.`);
      const order=graphDFS(start);
      ok(`DFS: ${order.join(' → ')}`); setLog(`DFS from ${start}.`,'success');
      animGraph(order);
    }
  }
}

/* ═════════════════════════════════════════════
   RENDER VISUALIZATION DISPATCHER
═════════════════════════════════════════════ */
function renderViz(){
  const stage=document.getElementById('vizStage');
  stage.innerHTML='';
  const ds=S.ds;
  if(ds==='array')     renderArray(stage);
  else if(ds==='linkedlist') renderLL(stage);
  else if(ds==='stack')     renderStack(stage);
  else if(ds==='queue')     renderQueue(stage);
  else if(ds==='hashtable') renderHash(stage);
  else if(ds==='tree')      renderBST(stage);
  else if(ds==='heap')      renderHeap(stage);
  else if(ds==='trie')      renderTrie(stage);
  else if(ds==='graph')     renderGraph(stage);
}

/* ═════════════════════════════════════════════
   ARRAY RENDER
═════════════════════════════════════════════ */
function renderArray(stage){
  const wrap=mk('div','viz-array-wrap');
  const is2D=S.type==='2D Array';
  if(is2D){
    // show as 3×3 grid from array
    const rows=3,cols=Math.ceil(S.array.length/rows);
    const grid=mk('div');
    grid.style.cssText='display:flex;flex-direction:column;gap:3px';
    for(let r=0;r<rows;r++){
      const rowDiv=mk('div','arr-2d-row');
      rowDiv.innerHTML=`<span class="arr-2d-label">[${r}]</span>`;
      for(let c=0;c<cols;c++){
        const i=r*cols+c;
        const box=mk('div','arr-box two-d');
        box.id=`arr-${i}`;
        box.textContent=i<S.array.length?S.array[i]:'';
        if(i>=S.array.length) box.style.opacity='.2';
        const cell=mk('div','arr-cell');
        cell.innerHTML=`<span class="arr-idx">[${r}][${c}]</span>`;
        cell.prepend(box);
        rowDiv.appendChild(cell);
      }
      grid.appendChild(rowDiv);
    }
    wrap.appendChild(grid);
  } else {
    const row=mk('div','viz-array');
    row.id='vizArray';
    S.array.forEach((val,i)=>{
      const cell=mk('div','arr-cell');
      const box=mk('div','arr-box'); box.id=`arr-${i}`; box.textContent=val;
      const idx=mk('div','arr-idx'); idx.textContent=`[${i}]`;
      cell.append(box,idx); row.appendChild(cell);
    });
    wrap.appendChild(row);
    if(!S.array.length) wrap.innerHTML='<div class="empty-state">Array is empty</div>';
  }
  stage.appendChild(wrap);
}
function highlight2d(id,cls){
  setTimeout(()=>{ const el=document.getElementById(id); if(el) el.classList.add(cls); },40);
}
function traverseTo(target,cls){
  let i=0;
  const step=()=>{
    if(i>0){const prev=document.getElementById(`arr-${i-1}`);if(prev&&i-1!==target)prev.classList.remove('highlight');}
    const el=document.getElementById(`arr-${i}`);
    if(el) el.classList.add(i===target?cls:'highlight');
    if(i<target){i++;setTimeout(step,Math.max(120,S.speed/(target+1)));}
  };
  step();
}
function traverseAll(){
  let i=0;
  const step=()=>{
    if(i>0){const p=document.getElementById(`arr-${i-1}`);if(p)p.classList.remove('highlight');}
    const el=document.getElementById(`arr-${i}`);if(el)el.classList.add('highlight');
    if(i<S.array.length-1){i++;setTimeout(step,S.speed*0.45);}
    else setTimeout(()=>{if(el)el.classList.remove('highlight');},S.speed);
  };
  if(S.array.length) step();
}

/* ═════════════════════════════════════════════
   LINKED LIST RENDER  (type-aware nodes)
═════════════════════════════════════════════ */
function renderLL(stage){
  const outer=mk('div','viz-ll-outer');
  const row=mk('div','viz-ll'); row.id='vizLL';
  if(!S.ll.length){outer.innerHTML='<div class="empty-state">List is empty</div>';stage.appendChild(outer);return;}

  S.ll.forEach((nd,i)=>{
    const item=mk('div','ll-item');
    // label row (HEAD / TAIL)
    const labelRow=mk('div','ll-label-row');
    if(i===0) labelRow.textContent='HEAD';
    else if(i===S.ll.length-1) labelRow.textContent='TAIL';
    item.appendChild(labelRow);

    let nodeEl;
    if(S.llType==='doubly'){
      nodeEl=mk('div','ll-node-doubly');
      nodeEl.id=`ll-node-${i}`;
      nodeEl.innerHTML=
        `<div class="ll-n-prev">←</div>`+
        `<div class="ll-n-data">${nd.v}</div>`+
        `<div class="ll-n-next">→</div>`;
    } else if(S.llType==='circular'){
      nodeEl=mk('div','ll-node-circular');
      nodeEl.id=`ll-node-${i}`;
      nodeEl.innerHTML=
        `<div class="ll-n-data">${nd.v}</div>`+
        `<div class="ll-n-circ-ptr">↻</div>`;
    } else {
      nodeEl=mk('div','ll-node-singly');
      nodeEl.id=`ll-node-${i}`;
      nodeEl.innerHTML=
        `<div class="ll-n-data">${nd.v}</div>`+
        `<div class="ll-n-ptr">→</div>`;
    }
    item.appendChild(nodeEl);
    row.appendChild(item);

    // Arrow between nodes
    if(i<S.ll.length-1){
      const arrowWrap=mk('div','ll-item');
      arrowWrap.appendChild(mk('div','ll-label-row')); // spacer
      const arrow=mk('span','ll-arrow'+(S.llType==='doubly'?' rev':S.llType==='circular'?' circ':''));
      arrow.textContent=S.llType==='doubly'?'⇄':'→';
      arrowWrap.appendChild(arrow);
      row.appendChild(arrowWrap);
    } else {
      // last node tail
      const tailWrap=mk('div','ll-item');
      tailWrap.appendChild(mk('div','ll-label-row'));
      if(S.llType==='circular'){
        const circ=mk('span','ll-arrow circ'); circ.textContent='→ HEAD'; tailWrap.appendChild(circ);
      } else {
        const arrowSpan=mk('span','ll-arrow'); arrowSpan.textContent='→';
        const nullEl=mk('div','ll-null'); nullEl.textContent='null';
        tailWrap.appendChild(arrowSpan); tailWrap.appendChild(nullEl);
      }
      row.appendChild(tailWrap);
    }
  });
  outer.appendChild(row);
  stage.appendChild(outer);
}
function highlightLL(idx){
  setTimeout(()=>{const el=document.getElementById(`ll-node-${idx}`);if(el)el.classList.add('hl');},50);
}
function animLLTraverse(target){
  let i=0;
  const step=()=>{
    if(i>0){const p=document.getElementById(`ll-node-${i-1}`);if(p&&i-1!==target)p.classList.remove('hl');}
    const el=document.getElementById(`ll-node-${i}`);
    if(el) el.classList.add(i===target?'found':'hl');
    if(i<target){i++;setTimeout(step,S.speed*0.5+60);}
  };
  step();
}

/* ═════════════════════════════════════════════
   STACK RENDER
═════════════════════════════════════════════ */
function renderStack(stage){
  const wrap=mk('div','viz-stack-wrap');
  const info=mk('div','stack-limit-bar');
  info.textContent=`Capacity: ${S.maxSize} | Used: ${S.stack.length}`;
  wrap.appendChild(info);
  if(!S.stack.length){
    wrap.innerHTML+='<div class="empty-state">Stack is empty</div>';
    stage.appendChild(wrap); return;
  }
  const frames=[...S.stack].reverse();
  frames.forEach((val,i)=>{
    const f=mk('div','stack-frame'+(i===0?' top-frame':''));
    f.innerHTML=`<span>${val}</span>${i===0?'<span class="stack-top-badge">TOP</span>':''}`;
    wrap.appendChild(f);
  });
  const base=mk('div','stack-base'); wrap.appendChild(base);
  stage.appendChild(wrap);
}

/* ═════════════════════════════════════════════
   QUEUE RENDER
═════════════════════════════════════════════ */
function renderQueue(stage){
  const wrap=mk('div','viz-queue-outer');
  const info=mk('div','q-limit-bar');
  info.textContent=`Capacity: ${S.maxSize} | Used: ${S.queue.length}`;
  wrap.appendChild(info);
  if(!S.queue.length){
    const empty=mk('div','empty-state'); empty.textContent='Queue is empty'; wrap.appendChild(empty);
    stage.appendChild(wrap); return;
  }
  const row=mk('div','viz-queue'); row.id='vizQueue';
  S.queue.forEach((val,i)=>{
    const cell=mk('div','q-cell');
    if(i===0) cell.classList.add('front-cell');
    if(i===S.queue.length-1) cell.classList.add('rear-cell');
    cell.textContent=val;
    row.appendChild(cell);
  });
  const labels=mk('div','q-labels');
  labels.innerHTML=`<span class="q-tag q-front-tag">FRONT = ${S.queue[0]}</span><span class="q-tag q-rear-tag">REAR = ${S.queue[S.queue.length-1]}</span>`;
  wrap.appendChild(row); wrap.appendChild(labels);
  stage.appendChild(wrap);
}

/* ═════════════════════════════════════════════
   HASH TABLE RENDER
═════════════════════════════════════════════ */
function renderHash(stage){
  const wrap=mk('div','viz-hash'); wrap.id='vizHash';
  for(let i=0;i<S.ht.capacity;i++){
    const slot=mk('div','hash-slot'); slot.id=`hs-${i}`;
    const idx=mk('div','hash-slot-idx'); idx.textContent=`[${i}]`;
    slot.appendChild(idx);
    const bucket=S.ht.table[i];
    if(bucket&&bucket.length){
      slot.classList.add('slot-active');
      bucket.forEach((e,j)=>{
        if(j>0){const a=mk('div','hash-chain-arrow');a.textContent='↓ chain';slot.appendChild(a);}
        const en=mk('div','hash-entry'); en.textContent=`${e.key}:${e.val}`; slot.appendChild(en);
      });
    }
    wrap.appendChild(slot);
  }
  stage.appendChild(wrap);
}
function highlightBucket(idx){
  setTimeout(()=>{
    const sl=document.getElementById(`hs-${idx}`);
    if(sl){sl.classList.add('slot-found');sl.querySelectorAll('.hash-entry').forEach(e=>e.classList.add('found-entry'));
    setTimeout(()=>{sl.classList.remove('slot-found');sl.querySelectorAll('.hash-entry').forEach(e=>e.classList.remove('found-entry'));},1800);}
  },50);
}

/* ═════════════════════════════════════════════
   BST RENDER  — pure SVG, no canvas needed
═════════════════════════════════════════════ */
function renderBST(stage){
  const isDark=document.body.dataset.theme!=='light';
  const W=Math.max(stage.offsetWidth||600,600), H=320;
  const cnt=mk('div','viz-tree-container');
  cnt.style.minWidth=W+'px';

  if(!S.bst||!S.bst.root){
    cnt.innerHTML='<div class="empty-state">Tree is empty — insert values.</div>';
    stage.appendChild(cnt); return;
  }

  // Assign x-positions using inorder counter
  const pos={};
  let counter=0;
  function assignPos(node,depth){
    if(!node) return;
    assignPos(node.left,depth+1);
    pos[node.val]={x:counter++*56,y:depth};
    assignPos(node.right,depth+1);
  }
  assignPos(S.bst.root,0);

  const xs=Object.values(pos).map(p=>p.x);
  const minX=Math.min(...xs), maxX=Math.max(...xs);
  const maxD=Math.max(...Object.values(pos).map(p=>p.y));
  const pad=46;
  const svgW=Math.max(W, counter*56+pad*2);
  const mapX=raw=>maxX===minX?svgW/2:pad+(raw-minX)/(maxX-minX)*(svgW-pad*2);
  const mapY=d=>44+d*Math.min(65,(H-70)/Math.max(maxD,1));

  const svg=svgEl('svg');
  svg.setAttribute('viewBox',`0 0 ${svgW} ${H}`);
  svg.setAttribute('width',svgW); svg.setAttribute('height',H);
  svg.setAttribute('class','tree-svg');

  // Draw edges first
  function drawEdges(node){
    if(!node) return;
    const p=pos[node.val];
    if(node.left){
      const c=pos[node.left.val];
      const line=svgEl('line');
      line.setAttribute('x1',mapX(p.x));line.setAttribute('y1',mapY(p.y));
      line.setAttribute('x2',mapX(c.x));line.setAttribute('y2',mapY(c.y));
      line.setAttribute('class','tree-edge');
      svg.appendChild(line);
      drawEdges(node.left);
    }
    if(node.right){
      const c=pos[node.right.val];
      const line=svgEl('line');
      line.setAttribute('x1',mapX(p.x));line.setAttribute('y1',mapY(p.y));
      line.setAttribute('x2',mapX(c.x));line.setAttribute('y2',mapY(c.y));
      line.setAttribute('class','tree-edge');
      svg.appendChild(line);
      drawEdges(node.right);
    }
  }
  drawEdges(S.bst.root);

  // Draw nodes
  Object.entries(pos).forEach(([val,p])=>{
    const g=svgEl('g'); g.id=`tn-${val}`;
    const cx=mapX(p.x), cy=mapY(p.y);
    const isRoot=parseInt(val)===S.bst.root.val;
    const circle=svgEl('circle');
    circle.setAttribute('cx',cx);circle.setAttribute('cy',cy);circle.setAttribute('r','20');
    circle.setAttribute('class',`tree-node-circle${isRoot?' root-circle':''}`);
    const text=svgEl('text');
    text.setAttribute('x',cx);text.setAttribute('y',cy);
    text.setAttribute('class','tree-node-text');
    text.textContent=val;
    g.appendChild(circle);g.appendChild(text);
    svg.appendChild(g);
  });

  cnt.appendChild(svg);
  stage.appendChild(cnt);
}
function highlightTreeNode(val){
  setTimeout(()=>{
    const g=document.getElementById(`tn-${val}`);
    if(!g) return;
    g.querySelector('circle').setAttribute('class','tree-node-circle found');
  },60);
}
function animTreeTraversal(seq){
  seq.forEach((val,i)=>{
    setTimeout(()=>{
      const g=document.getElementById(`tn-${val}`);
      if(!g) return;
      const c=g.querySelector('circle');
      if(c){
        c.setAttribute('class','tree-node-circle hl');
        setTimeout(()=>c.setAttribute('class','tree-node-circle'),S.speed*0.75);
      }
    },i*S.speed*0.65);
  });
}

/* ═════════════════════════════════════════════
   HEAP RENDER — SVG
═════════════════════════════════════════════ */
function renderHeap(stage){
  const n=S.heap.length;
  if(!n){stage.innerHTML='<div class="empty-state">Heap is empty — insert values.</div>';return;}
  const W=Math.max(stage.offsetWidth||600,600), H=280;
  const levels=Math.floor(Math.log2(n))+1;

  const svg=svgEl('svg');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.setAttribute('width','100%');svg.setAttribute('height',H);
  svg.setAttribute('class','heap-svg');

  const getPos=i=>{
    const lv=Math.floor(Math.log2(i+1));
    const posInLv=i-(Math.pow(2,lv)-1);
    const total=Math.pow(2,lv);
    const x=W/(total+1)*(posInLv+1);
    const y=38+lv*((H-56)/Math.max(levels-1,1));
    return{x,y};
  };

  // edges
  for(let i=0;i<n;i++){
    const p=getPos(i);
    [2*i+1,2*i+2].forEach(ci=>{
      if(ci<n){
        const c=getPos(ci);
        const line=svgEl('line');
        line.setAttribute('x1',p.x);line.setAttribute('y1',p.y);
        line.setAttribute('x2',c.x);line.setAttribute('y2',c.y);
        line.setAttribute('class','heap-edge');
        svg.appendChild(line);
      }
    });
  }
  // nodes
  for(let i=0;i<n;i++){
    const {x,y}=getPos(i);
    const g=svgEl('g'); g.id=`hp-${i}`;
    const c=svgEl('circle');
    c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r','20');
    const baseClass=S.heapType==='max'?'heap-node-max':'heap-node-min';
    c.setAttribute('class',baseClass+(i===0?(' '+(S.heapType==='max'?'heap-node-root-max':'heap-node-root-min')):''));
    const t=svgEl('text');
    t.setAttribute('x',x);t.setAttribute('y',y);
    t.setAttribute('class','heap-node-text');
    t.textContent=S.heap[i];
    g.appendChild(c);g.appendChild(t);
    svg.appendChild(g);
  }
  stage.appendChild(svg);
}
function highlightHeapNode(i){
  setTimeout(()=>{
    const g=document.getElementById(`hp-${i}`);
    if(!g) return;
    const c=g.querySelector('circle');
    if(c){ c.classList.add('hl'); setTimeout(()=>c.classList.remove('hl'),S.speed); }
  },60);
}

/* ═════════════════════════════════════════════
   TRIE RENDER — SVG
═════════════════════════════════════════════ */
function renderTrie(stage){
  if(!S.trie||!S.trie.root){stage.innerHTML='<div class="empty-state">Trie is empty.</div>';return;}
  const W=Math.max(stage.offsetWidth||700,700), H=300;
  const svg=svgEl('svg');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.setAttribute('width','100%');svg.setAttribute('height',H);
  svg.setAttribute('class','trie-svg');

  const pts=[];
  function build(node,char,depth,left,right,parentIdx,path){
    const x=(left+right)/2, y=36+depth*58;
    const id=pts.length;
    pts.push({x,y,char,isEnd:node.isEnd,parentIdx,path});
    const kids=Object.keys(node.ch);
    const w=(right-left)/Math.max(kids.length,1);
    kids.forEach((ch,i)=>build(node.ch[ch],ch,depth+1,left+i*w,left+(i+1)*w,id,path+ch));
  }
  build(S.trie.root,'*',0,0,W,-1,'');

  pts.forEach(p=>{
    if(p.parentIdx>=0){
      const par=pts[p.parentIdx];
      const line=svgEl('line');
      line.setAttribute('x1',par.x);line.setAttribute('y1',par.y);
      line.setAttribute('x2',p.x);line.setAttribute('y2',p.y);
      line.setAttribute('class','trie-edge');
      svg.appendChild(line);
    }
  });
  pts.forEach(p=>{
    const g=svgEl('g'); g.id=p.path===''?'trie-root':'trie-'+p.path;
    const c=svgEl('circle');
    c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('r','16');
    c.setAttribute('class',p.char==='*'?'trie-node-root':(p.isEnd?'trie-node-end':'trie-node-circle'));
    const t=svgEl('text');
    t.setAttribute('x',p.x);t.setAttribute('y',p.y);
    t.setAttribute('class','trie-node-text');
    t.textContent=p.char;
    g.appendChild(c);g.appendChild(t);
    svg.appendChild(g);
  });
  stage.appendChild(svg);
}
function highlightTrieNode(word){
  setTimeout(()=>{
    const g=document.getElementById('trie-'+word);
    if(!g) return;
    const c=g.querySelector('circle');
    if(c){ c.classList.add('hl'); setTimeout(()=>c.classList.remove('hl'),S.speed); }
  },60);
}
function animTrieTraverse(word){
  let i=0;
  const step=()=>{
    const path=word.slice(0,i);
    const g=document.getElementById(path===''?'trie-root':'trie-'+path);
    if(g){ const c=g.querySelector('circle'); if(c){ c.classList.add('hl'); setTimeout(()=>c.classList.remove('hl'),S.speed*0.6); } }
    if(i<word.length){ i++; setTimeout(step,S.speed*0.45); }
  };
  step();
}

/* ═════════════════════════════════════════════
   GRAPH RENDER  — Canvas
═════════════════════════════════════════════ */
function seedGraph(){
  S.graph.verts=[
    {name:'A',x:120,y:100},{name:'B',x:270,y:65},
    {name:'C',x:390,y:140},{name:'D',x:200,y:220},{name:'E',x:330,y:260},
  ];
  S.graph.edges=[
    {from:'A',to:'B'},{from:'A',to:'D'},{from:'B',to:'C'},
    {from:'C',to:'E'},{from:'D',to:'E'},{from:'B',to:'D'},
  ];
}
function renderGraph(stage){
  const wrap=mk('div','viz-graph-wrap');
  const canvas=document.createElement('canvas');
  canvas.id='graphCanvas';
  const W=Math.min((stage.offsetWidth||600)-20,580);
  canvas.width=W; canvas.height=330;
  wrap.appendChild(canvas);
  const hint=mk('div','graph-hint');
  hint.textContent='Use Add Vertex + Add Edge to build. Then run BFS or DFS.';
  wrap.appendChild(hint);
  stage.appendChild(wrap);
  drawGraph([]);
}
function drawGraph(highlighted=[]){
  const canvas=document.getElementById('graphCanvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  const W=canvas.width,H=canvas.height;
  const isDark=document.body.dataset.theme!=='light';
  ctx.clearRect(0,0,W,H);

  const edgeCol=isDark?'#334155':'#cbd5e0';
  const nodeFill=isDark?'#1e2a40':'#dbeafe';
  const textCol=isDark?'#e8eaf0':'#1a202c';

  // edges
  S.graph.edges.forEach(e=>{
    const f=S.graph.verts.find(v=>v.name===e.from);
    const t=S.graph.verts.find(v=>v.name===e.to);
    if(!f||!t) return;
    const isHL=highlighted.includes(e.from)&&highlighted.includes(e.to);
    ctx.save();
    ctx.strokeStyle=isHL?'#4f9eff':edgeCol;
    ctx.lineWidth=isHL?2.5:1.5;
    ctx.beginPath(); ctx.moveTo(f.x,f.y); ctx.lineTo(t.x,t.y); ctx.stroke();
    // arrowhead
    const dx=t.x-f.x, dy=t.y-f.y, len=Math.hypot(dx,dy)||1;
    const ux=dx/len, uy=dy/len;
    const ax=t.x-ux*24, ay=t.y-uy*24;
    ctx.fillStyle=isHL?'#4f9eff':edgeCol;
    ctx.beginPath();
    ctx.moveTo(ax+uy*5,ay-ux*5);
    ctx.lineTo(ax-uy*5,ay+ux*5);
    ctx.lineTo(t.x-ux*24,t.y-uy*24);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  });
  // vertices
  S.graph.verts.forEach(v=>{
    const isHL=highlighted.includes(v.name);
    ctx.save();
    if(isHL){ctx.shadowColor='#4f9eff';ctx.shadowBlur=16;}
    ctx.beginPath(); ctx.arc(v.x,v.y,22,0,Math.PI*2);
    ctx.fillStyle=isHL?'rgba(79,158,255,0.35)':nodeFill; ctx.fill();
    ctx.strokeStyle=isHL?'#4f9eff':'#7c5cfc'; ctx.lineWidth=2; ctx.stroke();
    ctx.restore();
    ctx.fillStyle=textCol; ctx.font='bold 13px Consolas,monospace';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(v.name,v.x,v.y);
  });
}
function graphBFS(start){
  const vis=new Set([start]),q=[start],ord=[];
  while(q.length){
    const v=q.shift(); ord.push(v);
    S.graph.edges.filter(e=>e.from===v&&!vis.has(e.to)).forEach(e=>{vis.add(e.to);q.push(e.to);});
    S.graph.edges.filter(e=>e.to===v&&!vis.has(e.from)).forEach(e=>{vis.add(e.from);q.push(e.from);});
  }
  return ord;
}
function graphDFS(start){
  const vis=new Set(),ord=[];
  function dfs(v){vis.add(v);ord.push(v);S.graph.edges.filter(e=>e.from===v&&!vis.has(e.to)).forEach(e=>dfs(e.to));}
  dfs(start); return ord;
}
function animGraph(order){
  let i=0;
  const step=()=>{ if(i>=order.length)return; drawGraph(order.slice(0,i+1)); i++; setTimeout(step,S.speed*0.6); };
  step();
}

/* ═════════════════════════════════════════════
   DATA STRUCTURE IMPLEMENTATIONS
═════════════════════════════════════════════ */
class HashTable{
  constructor(cap){this.capacity=cap;this.table=Array.from({length:cap},()=>[]);}
  hash(k){let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%this.capacity;return h;}
  insert(k,v){const b=this.table[this.hash(k)];const e=b.find(x=>x.key===k);if(e)e.val=v;else b.push({key:k,val:v});}
  search(k){const e=this.table[this.hash(k)].find(x=>x.key===k);return e?e.val:undefined;}
  delete(k){const idx=this.hash(k);const i=this.table[idx].findIndex(x=>x.key===k);if(i===-1)return false;this.table[idx].splice(i,1);return true;}
  size(){return this.table.reduce((s,b)=>s+b.length,0);}
}
class BSTNode{constructor(v){this.val=v;this.left=null;this.right=null;}}
class BST{
  constructor(){this.root=null;}
  insert(v){this.root=this._ins(this.root,v);}
  _ins(n,v){if(!n)return new BSTNode(v);if(v<n.val)n.left=this._ins(n.left,v);else if(v>n.val)n.right=this._ins(n.right,v);return n;}
  search(v){let n=this.root;while(n){if(v===n.val)return true;n=v<n.val?n.left:n.right;}return false;}
  delete(v){this.root=this._del(this.root,v);}
  _del(n,v){if(!n)return null;if(v<n.val){n.left=this._del(n.left,v);}else if(v>n.val){n.right=this._del(n.right,v);}else{if(!n.left)return n.right;if(!n.right)return n.left;let m=n.right;while(m.left)m=m.left;n.val=m.val;n.right=this._del(n.right,m.val);}return n;}
  inorder(){const r=[];const t=n=>{if(!n)return;t(n.left);r.push(n.val);t(n.right);};t(this.root);return r;}
  preorder(){const r=[];const t=n=>{if(!n)return;r.push(n.val);t(n.left);t(n.right);};t(this.root);return r;}
  postorder(){const r=[];const t=n=>{if(!n)return;t(n.left);t(n.right);r.push(n.val);};t(this.root);return r;}
  levelOrder(){if(!this.root)return[];const q=[this.root],r=[];while(q.length){const n=q.shift();r.push(n.val);if(n.left)q.push(n.left);if(n.right)q.push(n.right);}return r;}
  height(){const h=n=>n?1+Math.max(h(n.left),h(n.right)):0;return h(this.root);}
}
function heapInsert(v){
  S.heap.push(v);let i=S.heap.length-1;
  while(i>0){const p=Math.floor((i-1)/2);if(hcmp(S.heap[i],S.heap[p])){[S.heap[i],S.heap[p]]=[S.heap[p],S.heap[i]];i=p;}else break;}
  return i;
}
function heapDelRoot(){
  if(!S.heap.length)return null;
  const r=S.heap[0];S.heap[0]=S.heap.pop();heapify(0);return r;
}
function heapify(i){
  const n=S.heap.length;let t=i;
  const l=2*i+1,r=2*i+2;
  if(l<n&&hcmp(S.heap[l],S.heap[t]))t=l;
  if(r<n&&hcmp(S.heap[r],S.heap[t]))t=r;
  if(t!==i){[S.heap[i],S.heap[t]]=[S.heap[t],S.heap[i]];heapify(t);}
}
function hcmp(a,b){return S.heapType==='max'?a>b:a<b;}
class TrieNode{constructor(){this.ch={};this.isEnd=false;}}
class Trie{
  constructor(){this.root=new TrieNode();}
  insert(w){let n=this.root;for(const c of w){if(!n.ch[c])n.ch[c]=new TrieNode();n=n.ch[c];}n.isEnd=true;}
  search(w){let n=this.root;for(const c of w){if(!n.ch[c])return false;n=n.ch[c];}return n.isEnd;}
  delete(w){return this._del(this.root,w,0);}
  _del(n,w,i){if(!n)return false;if(i===w.length){if(!n.isEnd)return false;n.isEnd=false;return!Object.keys(n.ch).length;}const c=w[i];if(!n.ch[c])return false;const rm=this._del(n.ch[c],w,i+1);if(rm)delete n.ch[c];return!n.isEnd&&!Object.keys(n.ch).length;}
  prefixSearch(p){let n=this.root;for(const c of p){if(!n.ch[c])return[];n=n.ch[c];}const r=[];const col=(nd,s)=>{if(nd.isEnd)r.push(s);for(const[ch,child] of Object.entries(nd.ch))col(child,s+ch);};col(n,p);return r;}
}

/* ═════════════════════════════════════════════
   HERO CANVAS
═════════════════════════════════════════════ */
function initHeroCanvas(){
  const canvas=document.getElementById('heroCanvas');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  const W=canvas.width,H=canvas.height;
  const nodes=Array.from({length:14},()=>({
    x:Math.random()*W,y:Math.random()*H,
    vx:(Math.random()-.5)*.7,vy:(Math.random()-.5)*.7,
    r:3+Math.random()*4,
    label:['[ ]','→','{}','T','G','H','⊕','∅','BST','→'][Math.floor(Math.random()*9)]
  }));
  const COLS=['#4f9eff','#7c5cfc','#00e5ff'];
  function draw(){
    ctx.clearRect(0,0,W,H);
    nodes.forEach(n=>{
      n.x+=n.vx;n.y+=n.vy;
      if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;
    });
    nodes.forEach((a,i)=>{
      nodes.slice(i+1).forEach(b=>{
        const d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<110){ctx.save();ctx.globalAlpha=(1-d/110)*.3;ctx.strokeStyle=COLS[i%3];ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore();}
      });
    });
    nodes.forEach((n,i)=>{
      const col=COLS[i%3];
      ctx.save();ctx.shadowColor=col;ctx.shadowBlur=10;
      ctx.fillStyle=col+'22';ctx.strokeStyle=col;ctx.lineWidth=1.5;
      ctx.beginPath();ctx.arc(n.x,n.y,n.r+5,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.restore();
      ctx.fillStyle=col;ctx.font='9px Consolas,monospace';ctx.textAlign='center';
      ctx.fillText(n.label,n.x,n.y-n.r-5);
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ═════════════════════════════════════════════
   ROADMAP
═════════════════════════════════════════════ */
function buildRoadmap(){
  const el=document.getElementById('roadmapTree');
  const data=[
    {label:'Primitive Types',items:['Integer','Float','Character','Boolean','Pointer']},
    {label:'Linear Structures',items:['Array','Linked List','Stack','Queue','Hash Table']},
    {label:'Non-Linear Structures',items:['Binary Tree','BST','AVL Tree','Heap','Trie','Graph']},
    {label:'Algorithms',items:['Sorting','BFS / DFS','Dijkstra','Dynamic Programming']},
  ];
  const MAP={'Array':'array','Linked List':'linkedlist','Stack':'stack','Queue':'queue','Hash Table':'hashtable','Binary Tree':'tree','BST':'tree','AVL Tree':'tree','Heap':'heap','Trie':'trie','Graph':'graph'};
  el.innerHTML=`<div class="rm-root">◈ Data Structures & Algorithms</div>`+
    data.map(g=>`<div class="rm-group"><div class="rm-group-title">${g.label}</div><div class="rm-items">${
      g.items.map(it=>`<div class="rm-item" onclick="if(window.MAP)window.MAP['${it}']?loadDS(window.MAP['${it}']):null">${it}</div>`).join('')
    }</div></div>`).join('');
  window.MAP=MAP;
  el.querySelectorAll('.rm-item').forEach(btn=>{
    const key=MAP[btn.textContent];
    if(key) btn.onclick=()=>loadDS(key);
  });
}

/* ═════════════════════════════════════════════
   COMPLEXITY GRID
═════════════════════════════════════════════ */
function buildComplexityGrid(){
  const el=document.getElementById('complexityGrid');
  el.innerHTML=Object.entries(META).map(([key,m])=>`
    <div class="cxg-card" onclick="loadDS('${key}')">
      <div class="cxg-name">${m.title}</div>
      <div class="cx-rows">${m.cx.map(c=>`<div class="cx-row"><span class="cx-op">${c.o}</span><span class="cx-badge ${c.c}">${c.b}</span></div>`).join('')}</div>
    </div>`).join('');
}

/* ═════════════════════════════════════════════
   COMPARE
═════════════════════════════════════════════ */
function buildCompareSelects(){
  const opts=Object.entries(META).map(([k,m])=>`<option value="${k}">${m.title}</option>`).join('');
  document.getElementById('cmpA').innerHTML=opts;
  document.getElementById('cmpB').innerHTML=opts;
  document.getElementById('cmpA').value='array';
  document.getElementById('cmpB').value='linkedlist';
}
function runCompare(){
  const da=META[document.getElementById('cmpA').value];
  const db=META[document.getElementById('cmpB').value];
  const panel=m=>`<div class="cmp-panel"><h3>${m.title}</h3><div class="cmp-rows">
    <div class="cmp-row"><span class="cmp-key">Category</span><span>${m.sub}</span></div>
    <div class="cmp-row"><span class="cmp-key">Types</span><span>${m.types.join(', ')}</span></div>
    ${m.cx.map(c=>`<div class="cmp-row"><span class="cmp-key">${c.o}</span><span class="cx-badge ${c.c}">${c.b}</span></div>`).join('')}
    <div class="cmp-row"><span class="cmp-key">Use cases</span><span>${m.rw.map(r=>r.t).join(', ')}</span></div>
  </div></div>`;
  document.getElementById('compareResult').innerHTML=panel(da)+panel(db);
}

/* ═════════════════════════════════════════════
   UTILITY
═════════════════════════════════════════════ */
function mk(tag,cls){const el=document.createElement(tag);if(cls)el.className=cls;return el;}
function svgEl(tag){return document.createElementNS('http://www.w3.org/2000/svg',tag);}
function g(id){const el=document.getElementById(id);return el?el.value.trim():'';}
function err(msg){showResult(msg,'error');}
function ok(msg){showResult(msg,'success');}
function showResult(msg,type){
  const el=document.getElementById('opsResult');
  el.textContent=msg; el.className=`ops-result visible ${type}`;
}
function clearResult(){
  const el=document.getElementById('opsResult');
  el.className='ops-result'; el.textContent='';
}
function setLog(msg,type){
  document.getElementById('vizLog').innerHTML=`<span class="log-step log-${type}">${msg}</span>`;
}

/* ═════════════════════════════════════════════
   EXPOSE GLOBALS
═════════════════════════════════════════════ */
window.loadDS=loadDS; window.showPage=showPage; window.execOp=execOp;
window.selectOp=selectOp; window.selectType=selectType;
window.runCompare=runCompare; window.applyMaxSize=applyMaxSize;
