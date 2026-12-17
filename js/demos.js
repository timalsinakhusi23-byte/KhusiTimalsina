// Interactive examples used by the topic pages.
(() => {
  // Full stack: frontend form -> simulated backend validation -> local storage data layer.
  const taskForm = document.getElementById("taskForm");
  if (taskForm) {
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");
    const message = document.getElementById("taskMessage");
    const storageKey = "khusiPortfolioTasks";
    let tasks = [];
    try { tasks = JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch { tasks = []; }
    const save = () => localStorage.setItem(storageKey, JSON.stringify(tasks));
    const render = () => {
      list.replaceChildren();
      tasks.forEach(task => {
        const li = document.createElement("li");
        const text = document.createElement("span"); text.textContent = task.title;
        const remove = document.createElement("button"); remove.type = "button"; remove.textContent = "Remove";
        remove.addEventListener("click", () => { tasks = tasks.filter(item => item.id !== task.id); save(); render(); });
        li.append(text, remove); list.append(li);
      });
    };
    taskForm.addEventListener("submit", event => {
      event.preventDefault();
      const title = input.value.trim(); // simulated backend validation
      if (!title) { message.textContent = "Error: a task title is required."; return; }
      tasks.push({ id: Date.now(), title }); save(); render(); input.value = "";
      message.textContent = "201 Created — task validated and stored in this browser.";
    });
    document.getElementById("clearTasks").addEventListener("click", () => {
      tasks = []; save(); render(); message.textContent = "Stored tasks cleared.";
    });
    render();
  }

  // HTML playground: render user-authored markup in a sandboxed iframe.
  const renderButton = document.getElementById("renderHtml");
  if (renderButton) {
    const editor = document.getElementById("htmlEditor");
    const frame = document.getElementById("htmlPreview");
    const render = () => { frame.srcdoc = editor.value; };
    renderButton.addEventListener("click", render);
    render();
  }

  // CSS lab: modify the preview's live style properties.
  const preview = document.getElementById("cssPreview");
  if (preview) {
    const color = document.getElementById("accentPicker");
    const radius = document.getElementById("radiusRange");
    const radiusValue = document.getElementById("radiusValue");
    const font = document.getElementById("fontSelect");
    const apply = () => {
      preview.style.borderColor = color.value;
      preview.querySelector(".preview-eyebrow").style.color = color.value;
      preview.querySelector(".preview-orb").style.color = color.value;
      preview.querySelector("button").style.backgroundColor = color.value;
      preview.style.borderRadius = `${radius.value}px`;
      preview.style.fontFamily = font.value;
      radiusValue.value = `${radius.value}px`;
      radiusValue.textContent = `${radius.value}px`;
    };
    [color, radius, font].forEach(control => control.addEventListener("input", apply));
    document.getElementById("resetCss").addEventListener("click", () => {
      color.value = "#8df0cf"; radius.value = 20; font.value = "Manrope"; apply();
    });
    apply();
  }

  // JavaScript greeting: an event handler reads input and updates DOM text safely.
  const greetButton = document.getElementById("greetButton");
  if (greetButton) {
    greetButton.addEventListener("click", () => {
      const name = document.getElementById("nameDemo").value.trim();
      document.getElementById("greetOutput").textContent = name ? `Hello, ${name}! Keep creating.` : "Please enter a name first.";
    });
  }

  // JavaScript counter.
  const counter = document.getElementById("counterValue");
  if (counter) {
    let count = 0;
    const update = () => { counter.textContent = count; };
    document.getElementById("increaseCounter").addEventListener("click", () => { count++; update(); });
    document.getElementById("decreaseCounter").addEventListener("click", () => { count--; update(); });
    document.getElementById("resetCounter").addEventListener("click", () => { count = 0; update(); });
  }

  // Client-side email validation demonstration.
  const demoForm = document.getElementById("demoForm");
  if (demoForm) {
    demoForm.addEventListener("submit", event => {
      event.preventDefault();
      const email = document.getElementById("emailDemo");
      const feedback = document.getElementById("emailFeedback");
      if (email.validity.valid && email.value.trim()) feedback.textContent = "Looks like a valid email format. A real app must still verify it on the server.";
      else feedback.textContent = "Please enter a valid email address (for example, name@example.com).";
    });
  }

  const sendApi = document.getElementById("sendApi");
  if (sendApi) sendApi.addEventListener("click", () => {
    const method=document.getElementById("httpMethod").value, path=document.getElementById("apiPath").value.trim()||"/api/example";
    const meaning={GET:"Read: the server would look up information and return it.",POST:"Create: the server would validate input and create a record.",PUT:"Update: the server would update an existing resource.",DELETE:"Delete: the server would remove a resource if authorised."};
    document.getElementById("apiResponse").textContent=`${method} ${path} — ${meaning[method]} Example response: 200 OK (simulated).`;
  });
  const crudForm=document.getElementById("crudForm");
  if(crudForm){const input=document.getElementById("crudInput"),list=document.getElementById("crudList");let records=[];
    const render=()=>{list.replaceChildren();records.forEach(record=>{const li=document.createElement("li"),label=document.createElement("span"),actions=document.createElement("span");label.textContent=record.text;
      const edit=document.createElement("button");edit.type="button";edit.textContent="Edit";edit.addEventListener("click",()=>{const v=prompt("Update this record:",record.text);if(v&&v.trim()){record.text=v.trim();render();}});
      const del=document.createElement("button");del.type="button";del.textContent="Delete";del.addEventListener("click",()=>{records=records.filter(x=>x.id!==record.id);render();});actions.append(edit,del);li.append(label,actions);list.append(li);});};
    crudForm.addEventListener("submit",e=>{e.preventDefault();const value=input.value.trim();if(value){records.push({id:Date.now(),text:value});input.value="";render();}});
  }
  const htmlContactDemo=document.getElementById("htmlContactDemo");
  if(htmlContactDemo)htmlContactDemo.addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("htmlName").value.trim(),msg=document.getElementById("htmlMessage").value.trim();document.getElementById("htmlFormOutput").textContent=`Form preview — Name: ${name}. Message: ${msg}`;});
  const boxSample=document.getElementById("boxModelSample");
  if(boxSample){const pad=document.getElementById("boxPadding"),mar=document.getElementById("boxMargin"),update=()=>{boxSample.style.padding=`${pad.value}px`;boxSample.style.margin=`${mar.value}px`;document.getElementById("boxPaddingValue").textContent=`${pad.value}px`;document.getElementById("boxMarginValue").textContent=`${mar.value}px`;};pad.addEventListener("input",update);mar.addEventListener("input",update);update();}
  const layout=document.getElementById("layoutCompare");
  if(layout){const explain=document.getElementById("layoutExplain");document.getElementById("showFlex").addEventListener("click",()=>{layout.style.display="flex";layout.style.gridTemplateColumns="";[...layout.children].forEach(el=>el.style.flex="1 1 130px");explain.textContent="Flexbox arranges items along one axis and can wrap them onto another line.";});document.getElementById("showGrid").addEventListener("click",()=>{layout.style.display="grid";layout.style.gridTemplateColumns="repeat(2,minmax(0,1fr))";[...layout.children].forEach(el=>el.style.flex="initial");explain.textContent="Grid controls rows and columns together, creating a two-dimensional layout.";});}
})();