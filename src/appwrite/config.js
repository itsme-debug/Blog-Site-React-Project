import conf from "../conf/conf";
import { Client, ID , Databases,TablesDB ,Storage,Query,Permission,Role } from "appwrite";

export class Services{
    client = new Client()
    databases;
    bucket;

    constructor(){
        this.client 
            .setEndpoint(conf.appwriteURL) 
            .setProject(conf.appwriteProjectID);
        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)
    }   

    async createPost({title,slug,content,featuredImage,status,userId}){
        try {
            return await this.databases.createDocument(
                                                     conf.appwriteDatabaseID,
                                                     conf.appwriteCOllectionID,
                                                     slug,
                                                     {
                                                        title,
                                                        content,
                                                        featuredImage,
                                                        status,
                                                        userId
                                                     }

            )
        } catch (error) {
            console.log('AppWrite Service :: createPost :: error ' , error) 
            throw error;
        }
    }

    async updatePost(slug,{title,content,featuredImage,status,userId}){
        try {
            return await this.databases.updateDocument(
                                                     conf.appwriteDatabaseID,
                                                     conf.appwriteCOllectionID,
                                                     slug,
                                                     {
                                                        title,
                                                        content,
                                                        featuredImage,
                                                        status,
                                                        userId
                                                    }                                                    
            )
        } catch (error) {
            console.log('AppWriteService Error :: updatePost :: Error ',error)
            throw error
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                                                 conf.appwriteDatabaseID,
                                                 conf.appwriteCOllectionID,
                                                 slug                                                
            )
            return true;
        } catch (error) {
            console.log('AppWriteService Error :: deletePost :: Error ',error)
            return false
        }
    }    

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                                                     conf.appwriteDatabaseID,
                                                     conf.appwriteCOllectionID,
                                                     slug                                                
            )
        } catch (error) {
            console.log('AppWriteService Error :: getPost :: Error ',error)
            return false
        }
    }      

    async getPosts(queries = [Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(
                                                      conf.appwriteDatabaseID,
                                                      conf.appwriteCOllectionID,
                                                      queries
            )
        } catch (error) {
            console.log('AppWrite Service Error :: getPosts :: error',error)
            return false
        }
    }

// file upload services

    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                                                  conf.appwriteBucketID,
                                                  ID.unique(),
                                                  file,
                                                  [
                                                    Permission.read(Role.any())
                                                  ]
                                                  
            )
        } catch (error) {
            console.log("App Service Error :: uploadFile :: Error" , error)
            return false
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                                                 conf.appwriteBucketID,
                                                 fileId,
            )
            return true
        } catch (error) {
            console.log("App Service Error :: deleteFile :: Error" , error)
            return false
        }
    }

    getFilePreview(fileId){
        const result = this.bucket.getFileView(
                                            conf.appwriteBucketID,
                                            fileId,
                                             
        )
        console.log(result);
        
        return result
    }

    
}

const services = new Services();
export default services