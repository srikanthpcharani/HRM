const {db} = require("../config/firebase")
const createpay= async (req,res) => {
    try{
    const {uid,salary,bonus,deduction}=req.body
    if(!salary || !bonus || !deduction){
        return res.json({
            message:"All fields are required"
        })

    }
    const netsalary = salary+(bonus || 0 ) + (deduction || 0)
   const payroll=await db.collection("payroll").add({
        uid,
        salary,
        bonus,
        deduction,
        netsalary,
        status:"pending",
        createdAt:new Date().toISOString().split("T")[0]
    })
    res.json({
        message:"payroll created succesfully"
        ,payroll:payroll.id
    })
    }
    catch(error){
        next(error)
    }
}

const payslips = async (req,res) => {
    try{
    const {
      uid,
      month,
      year,
      basicSalary,
      hra,
      allowances,
      deductions
    } = req.body
    const grosssalary = basicSalary+hra+allowances;
    const netsalary=grosssalary-deductions
    const payslip = {
        uid,
        month,
        year,
        grosssalary,
        basicSalary,
        netsalary
    }
    const docref = await db.collection("payslips").add(payslip)
    res.json({
        message:"user payslips created succesful",
        uid:docref.id
    })
}
    catch(error){
        next(error);
    }

}





module.exports={createpay,payslips}