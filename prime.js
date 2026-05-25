const readline=require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
})
readline.question("Enter the number=",(n)=>{
    n=Number(n)  // readline take n as string so in this line we convert it into int
    flag=0
    for(i=2;i<n;i++){
        if(n%i==0){
            flag++
        }
    }
    if(flag==0){
        console.log("Prime number")
    }
    else{
        console.log("Not prime")
    }
    readline.close()
})