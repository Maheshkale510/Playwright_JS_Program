// Calculate electricity charges based on units consumed (up to 100 units ₹2/unit, 101–200 ₹3/unit, above 200 ₹5/unit).


let unit=10;
var charges;

if(unit>=0 && unit<=100)
{

charges= unit*2;
console.log("Electricity bill: " + charges);

}

else if(unit>100 && unit<=200)
{

charges= unit*3;
console.log("Electricity bill: " + charges);

}

else if(unit>200)

{

charges= unit*5;
console.log("Electricity bill: " + charges);
}

else
{
console.log("invalid units");
}