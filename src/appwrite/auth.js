import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class Authservices  {
        client = new Client()
        account ;

        constructor(){
                this.client 
                        .setEndpoint(conf.appwriteURL) 
                        .setProject(conf.appwriteProjectID); 

                this.account = new Account(this.client)
        }            
        
        async createUserAccount({email,password,name}){
                try {
                     const userAccount = await this.account.create(ID.unique(),email,password,name) 
                     if (userAccount) {
                        // call another mtd
                        return this.logIn({email,password})
                     } else {
                        return userAccount
                     } 
                } catch (error) {
                       throw error 
                }
        }

        async logIn({email,password}){
                try {
                        return await this.account.createEmailPasswordSession(email,password)
                } catch (error) {
                        throw error
                        
                }
        }

        async getCurrentUser(){
                try {
                        const user  = await this.account.get();
                        return user
                } catch (error) {
                        if (error.code === 401) {
                                return null
                        }
                        console.log('AppWrite Service :: getCurrentUser :: error ' , error)   
                        return null;
                }
        }

        async logOut(){
                try {
                        return await this.account.deleteSessions("current")
                } catch (error) {
                        console.log('AppWrite Service :: Logout :: error ' , error)
                }
        }
}

const authservices = new Authservices() 

export default authservices