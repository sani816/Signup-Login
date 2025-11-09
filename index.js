function signup(usernames){
    let users=["sania","payel","megh","kriti"]
    if(users.includes(usernames)){
        return("User Already Regsistered, Please Login")
    }else{
        users.push(usernames)
        return("Signup Sucessfull, Please Login")
    } 
}
res=signup("david")
console.log(res)
res=signup("sania")
console.log(res)

function login(userName, password){
    let users=["saheba","ayesha","virat","samim"]
    if(users.includes(userName) && password=="Emp@123"){
         return ("Login succesfull..")
    }else if(users.includes(userName) && password!="Emp@123"){
        return("Wrong password...")
    }else{
        return("User Not Found, Please Signup")
    }
 }
res=login("sania","Emp@123")
console.log(res)
res=login("virat","Emp@123")
console.log(res)
res=login("ayesha","Emp@1236")
console.log(res)


