const {mongoUserName, password}=process.env;

const connectionSrt = "mongodb+srv://"+ mongoUserName + ":"+ password + "@cluster0.nf5b5dq.mongodb.net/productDB?retryWrites=true&w=majority&appName=Cluster0"
export default connectionSrt;