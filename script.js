let mainArr = [10, 20, 30, 40, 50];


function f1() {
    let s = document.getElementById('in1').value;
    document.getElementById('res1').innerText = s.split('').reverse().join('');
}

function f2() {
    let s = document.getElementById('in2').value;
    document.getElementById('res2').innerText = s.length >= 4 ? s[2] + " and " + s[3] : "At least 4 characters!";
}

function f3() {
    let words = document.getElementById('in3').value.split(' ');
    let longest = words.reduce((a, b) => b.length > a.length ? b : a, "");
    document.getElementById('res3').innerText = longest;
}

function f4() { document.getElementById('res4').innerText = document.getElementById('in4').value.toLowerCase(); }

function f5() { document.getElementById('res5').innerText = document.getElementById('in5').value.toUpperCase(); }

function f6() {
    let s = document.getElementById('in6').value;
    let words = s.trim().split(/\s+/).length;
    let syms = s.replace(/[a-zA-Z0-9\s]/g, '').length;
    document.getElementById('res6').innerText = `Letter: ${words}, Character: ${syms}`;
}
function f7() { document.getElementById('res7').innerText = "Created: " + JSON.stringify(mainArr); }

function f8() { document.getElementById('res8').innerText = "Element 3: " + mainArr[2]; }

function f9() { alert("Last item: " + mainArr[mainArr.length - 1]); }

function f10() {
    let txt = prompt("Enter Text:");
    alert(txt[9] || "No character 10");
}

function f11() {
    mainArr = mainArr.map(x => x * 2);
    document.getElementById('res11').innerText = JSON.stringify(mainArr);
}

function f12() {
    mainArr.splice(0, 1);
    document.getElementById('res12').innerText = "Deleted: " + JSON.stringify(mainArr);
}

function f13() {
    let a = +document.getElementById('n1').value;
    let b = +document.getElementById('n2').value;
    let op = prompt("Enter the action. (+, -, *, /):");
    let r = eval(`${a} ${op} ${b}`);
    document.getElementById('res13').innerText = "Result: " + r;
}

function f14() { document.getElementById('res14').innerText = +document.getElementById('n1').value + +document.getElementById('n2').value; }
function f15() { document.getElementById('res14').innerText = +document.getElementById('n1').value * +document.getElementById('n2').value; }
function f16() { document.getElementById('res14').innerText = (+document.getElementById('n1').value / +document.getElementById('n2').value).toFixed(2); }

function f17() {
    let n = +document.getElementById('in17').value;
    document.getElementById('res17').innerText = n % 2 === 0 ? "Couple" : "Odd";
}
function f18() { document.getElementById('res18').innerText = "Entered name: " + document.getElementById('fname').value; }

function f19() {
    let val = document.getElementById('fname').value;
    document.getElementById('res19').innerText = val ? "1 field full" : "The field is empty.";
}

function f20() {
    let person = { name: "Abdulbosid", set: "E" };
    document.getElementById('res20').innerText = `Object: ${person.name}, Set: ${person.set}`;
}