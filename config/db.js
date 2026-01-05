import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const { connection } = await mongoose.connect(process.env.MONGO_CONNECTION_STR);
        console.log(`mongoDB connected at port ${connection.port}`);
    }
    catch (e) {
        console.log('failed to coonect to DB', e);
        process.exit(1);
    }
}

export default connectDB;