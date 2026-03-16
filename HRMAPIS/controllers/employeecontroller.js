const {db,auth} = require("../config/firebase")

const createEmployee= async (req,res,next) => {
    try{
        console.log("Starting employee creation for:", req.body.email);
        const {firstName,lastName,email,phone,dob,gender,address,department,designation,employeeType,dateofjoin,salary}=req.body;
        
        let userRecord;
        try {
            console.log("Creating Firebase user...");
            userRecord = await auth.createUser({
                email,
                displayName: `${firstName} ${lastName}`,
            });
        } catch (authError) {
            if (authError.code === 'auth/email-already-exists') {
                console.log("User already exists in Firebase Auth. Fetching existing record...");
                userRecord = await auth.getUserByEmail(email);
            } else {
                throw authError;
            }
        }
        
        console.log("Setting custom claims for UID:", userRecord.uid);
        await auth.setCustomUserClaims(userRecord.uid,{
            role:"employee"
        });
        
        const employeeid  = `EMP-${Date.now()}`;
        const employeeData = {
            employeeid,
            uid:userRecord.uid,
            firstName,
            lastName,
            email,
            phone,
            dob,
            gender,address,department,designation,employeeType,dateofjoin,salary
        }
        
        console.log("Saving to Firestore collection 'Employe'...");
        await db.collection("Employe").doc(userRecord.uid).set({
            status:"active",
             leaveBalance: {             
             casual: 12,
            sick: 10,
              annual: 15
              },
            employeeData
        })
        
        console.log("Employee creation successful!");
        res.status(201).json({
            success: true,
            message:"User data saved successfully"
        })
    }
    catch(error){
        console.error("Employee Creation Error:", error);
        res.status(400).json({
            success: false,
            message: error.message,
            code: error.code
        });
    }
}

const getemployee= async (req,res,next) => {
        try{
            const users =await db.collection("Employe").get()
            const details=users.docs.map((doc) => ({
                uid:doc.id,
                ...doc.data()
            }))
            res.json({
                message:JSON.stringify(details)
            })
        } 
        catch(error){
            console.log(error)
            next(error);
        }
}
const getemployeebyid   = async (req,res,next) => {
       try{             const {uid}= req.params
             const user=await db.collection("Employe").doc(uid).get()
             res.json({
                message:"specific user id we got it",
                userid:user.id,
                email:user.data().email
             })
}
 catch(error){
    console.log(error)
    next(error)
 }
}

const updateemployee  = async (req,res,next) => {
    try{
    const id=req.params
    const updatedata=req.body
    const user=await db.collection('Employe').doc(id)
    await user.update(updatedata)
      res.json({
            success: true,
            message: "Employee updated successfully"
        })
}
  catch(error){
    next(error)
}
    
}

module.exports={createEmployee,getemployee,getemployeebyid,updateemployee}