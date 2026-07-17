function calculateSD(){

const x1=parseFloat(document.getElementById("value1").value);

const x2=parseFloat(document.getElementById("value2").value);

const result=document.getElementById("result");

if(isNaN(x1)||isNaN(x2)){

result.innerHTML=`
<h2>Error</h2>
<p>Please enter both values.</p>
`;

return;

}

const mean=(x1+x2)/2;

const sumSquared=
Math.pow(x1-mean,2)+
Math.pow(x2-mean,2);

const sampleSD=Math.sqrt(sumSquared);

result.innerHTML=`

<h2>Calculation Complete</h2>

<p><strong>Mean</strong></p>

<h3>${mean.toFixed(3)}</h3>

<br>

<p><strong>Sample Standard Deviation</strong></p>

<h1 style="color:#2563eb">
${sampleSD.toFixed(3)}
</h1>

`;

}

function clearFields(){

document.getElementById("value1").value="";

document.getElementById("value2").value="";

document.getElementById("result").innerHTML=`

<h2>Result</h2>

<p>Your Sample SD will appear here.</p>

`;

}