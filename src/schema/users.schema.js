import { Schema, model } from 'mongoose';

const userSchema = new Schema({
    fullName: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    age: { type: Number }
}, {
    timestamps: true,
    versionKey: false
});

export default model('User', userSchema);
