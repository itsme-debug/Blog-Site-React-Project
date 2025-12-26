const conf = {
    appwriteURL: String(import.meta.env.VITE_APPWRITE_URL_ENDPOINT),
    appwriteProjectID: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDatabaseID: String(import.meta.env.VITE_APPWRITE_DATABSE_ID),
    appwriteCOllectionID: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID ),
    appwriteBucketID: String(import.meta.env.VITE_APPWRITE_BUCKET_ID ),
}

export default conf