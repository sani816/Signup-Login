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


