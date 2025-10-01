export class UserService{
    constructor(){
        this.users=[]
    }
    addUser(user){
        this.users.forEach((element)=>{
            if(element.id===user.id){
                return "User allaqachon mavjud"
            }else{
                this.users.push(user)
                return "User qo'shildi"
            }
        })
    }
    getAllUsers(){
        return this.users
    }
    findUserById(id){
        this.users.forEach((element)=>{
            if(element.id===id){
                return element
            }
        })
    }
}