const { Schema, models, model } = require("mongoose");
const common = {
    type: String,
    required: true,
    trim: true
}

const projectSchema = new Schema({
    title: common,
    description: common,
    status: {
        ...common,
        enum: ["active", "inactive"]
    }
},
{
    timestamps:true
})

const Project = models.Project || model('Project',projectSchema)

export default Project