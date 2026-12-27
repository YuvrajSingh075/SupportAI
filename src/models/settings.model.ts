import mongoose from "mongoose"

interface ISettings {
    ownerId: string,
    businessName: string,
    supportEmail: string,
    knowledge: string
}

const settingsSchema = new mongoose.Schema<ISettings>({
    ownerId: {
        type: String,
        required: true,
        unique: true
    },
    businessName: {
        type: String,
        required: true,
    },
    supportEmail: {
        type: String,
        required: true,
        trim: true
    },
    knowledge: {
        type: String,
        required: true
    }

}, {timestamps: true})

const Settings = mongoose.models?.Settings || mongoose.model("Settings", settingsSchema)

export default Settings;