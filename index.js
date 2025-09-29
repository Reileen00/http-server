const express = require('express');

const app = express();

const port = 3000;

app.get("/sum",function(req,res){
    const a =req.query.a;
    const b =req.query.b;
    const sum = Number(a) + Number(b);
    res.send(`The sum of ${a} and ${b} is ${sum}`);
})

app.get("/product",function(req,res){
    const a =req.query.a;
    const b =req.query.b;
    const product = Number(a) * Number(b);
    res.send(`The product of ${a} and ${b} is ${product}`);
})


app.get("/divide",function(req,res){
    const a =req.query.a;
    const b =req.query.b;
    if(b==0){
        res.send("Division by zero is not allowed.");
    } else {
        const divide = Number(a) / Number(b);
        res.send(`The division of ${a} by ${b} is ${divide}`);
    }
})

app.get("/subtract",function(req,res){
    const a =req.query.a;
    const b =req.query.b;
    const subtract = Number(a) - Number(b);
    res.send(`The subtraction of ${b} from ${a} is ${subtract}`);
})

app.get("/modulus",function(req,res){
    const a =req.query.a;
    const b =req.query.b;
    if(b==0){
        res.send("Modulus by zero is not allowed.");
    } else {
        const modulus = Number(a) % Number(b);
        res.send(`The modulus of ${a} by ${b} is ${modulus}`);
    }
})

app.get("/power",function(req,res){
    const a =req.query.a;
    const b =req.query.b;
    const power = Math.pow(Number(a), Number(b));
    res.send(`The ${a} raised to the power of ${b} is ${power}`);
})

app.get("/sqrt",function(req,res){
    const a =req.query.a;
    if(a<0){
        res.send("Square root of negative number is not allowed.");
    } else {
        const sqrt = Math.sqrt(Number(a));
        res.send(`The square root of ${a} is ${sqrt}`);
    }
})

app.get("/cube",function(req,res){
    const a =req.query.a;
    const cube = Math.pow(Number(a), 3);
    res.send(`The cube of ${a} is ${cube}`);
})

app.get("/factorial",function(req,res){
    const a =req.query.a;
    if(a<0){
        res.send("Factorial of negative number is not defined.");
    } else {
        let factorial = 1;
        for(let i=1; i<=a; i++){
            factorial *= i;
        }
        res.send(`The factorial of ${a} is ${factorial}`);
    }
})

app.get("/log",function(req,res){
    const a =req.query.a;
    if(a<=0){
        res.send("Logarithm of non-positive number is not defined.");
    } else {
        const log = Math.log(Number(a));
        res.send(`The natural logarithm of ${a} is ${log}`);
    }
})

app.get("/exp",function(req,res){
    const a =req.query.a;
    const exp = Math.exp(Number(a));
    res.send(`The exponential of ${a} is ${exp}`);
})

app.get("/abs",function(req,res){
    const a =req.query.a;
    const abs = Math.abs(Number(a));
    res.send(`The absolute value of ${a} is ${abs}`);
})

app.get("/ceil",function(req,res){
    const a =req.query.a;
    const ceil = Math.ceil(Number(a));
    res.send(`The ceiling value of ${a} is ${ceil}`);
})

app.get("/floor",function(req,res){
    const a =req.query.a;
    const floor = Math.floor(Number(a));
    res.send(`The floor value of ${a} is ${floor}`);
})

app.get("/round",function(req,res){
    const a =req.query.a;
    const round = Math.round(Number(a));
    res.send(`The rounded value of ${a} is ${round}`);
})

app.get("/max",function(req,res){
    const a =req.query.a;
    const b =req.query.b;
    const max = Math.max(Number(a), Number(b));
    res.send(`The maximum of ${a} and ${b} is ${max}`);
})

app.get("/min",function(req,res){
    const a =req.query.a;
    const b =req.query.b;
    const min = Math.min(Number(a), Number(b));
    res.send(`The minimum of ${a} and ${b} is ${min}`);
})

app.get("/sin",function(req,res){
    const a =req.query.a;
    const sin = Math.sin(Number(a));
    res.send(`The sine of ${a} is ${sin}`);
})

app.get("/cos",function(req,res){
    const a =req.query.a;
    const cos = Math.cos(Number(a));
    res.send(`The cosine of ${a} is ${cos}`);
})

app.get("/tan",function(req,res){
    const a =req.query.a;
    const tan = Math.tan(Number(a));
    res.send(`The tangent of ${a} is ${tan}`);
})

app.get("/csc",function(req,res){
    const a =req.query.a;
    const sin = Math.sin(Number(a));
    if(sin==0){
        res.send("Cosecant is undefined for this input.");
    } else {
        const csc = 1/sin;
        res.send(`The cosecant of ${a} is ${csc}`);
    }
})  
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});