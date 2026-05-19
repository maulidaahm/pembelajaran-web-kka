const defaultCode = `<!DOCTYPE html>
<html>
<head>
<title>Website Pertama</title>
</head>
<body>
<h1>Hello World</h1>
<p>Saya sedang belajar HTML</p>
</body>
</html>`;

const taskCode = ``;

let currentMode = "simulator";

function setMode(mode, btn){
    currentMode = mode;

    document.querySelectorAll('.mode-btn').forEach(button=>{
        button.classList.remove('bg-blue-600','text-white');
        button.classList.add('bg-white');
    });

    btn.classList.remove('bg-white');
    btn.classList.add('bg-blue-600','text-white');

    if(mode === 'tugas'){
        document.getElementById('taskBox').classList.remove('hidden');
        document.getElementById('htmlCode').value = taskCode;

        // sembunyikan tombol contoh
        document.getElementById('exampleBtn').style.display = "none";

    }else{
        document.getElementById('taskBox').classList.add('hidden');
        document.getElementById('htmlCode').value = defaultCode;

        // tampilkan tombol contoh
        document.getElementById('exampleBtn').style.display = "inline-block";
    }

    runCode();
}

function cleanCode(code){
  return code;
}

function runCode() {
    let code = document.getElementById('htmlCode').value;

    code = cleanCode(code);

    const preview = document.getElementById('preview').contentWindow.document;

    preview.open();
    preview.write(code);
    preview.close();

    validateHTML(code);
    document.getElementById('status').innerText = 'Berjalan';
}

function resetCode() {
    if(currentMode === "tugas"){
        document.getElementById('htmlCode').value = "";
    }else{
        document.getElementById('htmlCode').value = defaultCode;
    }

    runCode();
}

function exampleCode() {
    document.getElementById('htmlCode').value = defaultCode;
}

function validateHTML(code) {
    let result = [];

    if(code.includes('<html>')) result.push('✅ Tag html ada');
    else result.push('❌ Tag html tidak ada');

    if(code.includes('<head>')) result.push('✅ Tag head ada');
    else result.push('❌ Tag head tidak ada');

    if(code.includes('<body>')) result.push('✅ Tag body ada');
    else result.push('❌ Tag body tidak ada');

    if(code.includes('<title>')) result.push('✅ Tag title ada');
    else result.push('❌ Tag title tidak ada');

    document.getElementById('validationResult').innerHTML = result.join('<br>');
}

setTimeout(()=>{
  const textarea = document.getElementById('htmlCode');
  if(textarea){
    textarea.value = defaultCode;
    runCode();
  }
},100);