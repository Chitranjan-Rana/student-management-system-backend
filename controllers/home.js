import Student from "../models/studentSchema.js";

const home = async (req, res) => {

    const page = parseInt(req.query.page) || 1;
    const limit = 5;

    try {
        const totalStudents = await Student.countDocuments();
        const totalPages = Math.ceil(totalStudents / limit);
        const records = await Student.find({}).skip((page - 1) * limit).limit(limit).exec();
        res.render("index",{records, currentPage:page,totalPages });
    
    } catch (error) {
        console.log(error.message);
    }
    

    
};

const student_new_record = async (req, res) => {

    try {
       res.render('student_new_record')

    } catch (error) {
        console.log(error.message)
    }
};

const add_new_record = async(req, res) => {

    try {
        
        const record = await Student({
            name:req.body.name,
            email:req.body.email,
            city:req.body.city,
            contact:req.body.contact
        })

        if(record){
            await record.save();
            console.log("New Record Added!")
            res.redirect('/');
        }else{
            console.log("New Record Not Addedd!");
            res.redirect('/new_record');
        }
        
        
    } catch (error) {
        console.log(error.message)
    }

}

const edit_student_record = async (req, res) => {

    try {

        const record = await Student.findById(req.params.id);
        res.render('update_record', {record});
        
    } catch (error) {
        console.log(error.message)
        
    }

}

const update_record = async (req, res) => {

    try {
        const user = await Student.findByIdAndUpdate(req.params.id, req.body, {'new': true});
        res.redirect('/');
        
    } catch (error) {
        console.log(error.message)
        
    }
}

const delete_student = async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/');
}

const search_student = async (req, res) => {
    try {
        const searchQuery = req.body.search;
        const students = await Student.find({
            name: { $regex: searchQuery, $options: 'i'}
        });
        res.render('result', {students, searchQuery});
    } catch (error) {
        console.log(error.message);
    }
}



export { home, student_new_record, add_new_record, edit_student_record, update_record, delete_student, search_student };
