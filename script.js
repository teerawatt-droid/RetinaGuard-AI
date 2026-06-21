function analyze() {

const input = document.getElementById("fileInput");
const result = document.getElementById("result");
const preview = document.getElementById("preview");

if (input.files.length === 0) {
result.innerHTML = "กรุณาอัปโหลดภาพก่อน";
return;
}

const file = input.files[0];
const reader = new FileReader();

reader.onload = function(e) {
preview.innerHTML = `<img src="${e.target.result}" width="300">`;
};

reader.readAsDataURL(file);

// จำลอง AI prediction
const labels = [
"🟢 Normal Retina (ปกติ)",
"🟡 Suspected Glaucoma (เสี่ยงต้อหิน)",
"🟠 Retinal Abnormality Detected",
"🔴 High Risk - Immediate Check Recommended"
];

const random = labels[Math.floor(Math.random() * labels.length)];

setTimeout(() => {
result.innerHTML = `
<p>ผลการวิเคราะห์ AI</p>
<h2>${random}</h2>
<p>Confidence: ${(Math.random()*10+85).toFixed(2)}%</p>
`;
}, 1500);
}
