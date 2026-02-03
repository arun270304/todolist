import todomodel from "../Models/Todomodels.js";

export const createitem=async(req,res)=>{
    try {
        const {Task}=req.body;
         if(!Task)
            return res.status(400).json({messsage:"not....... found"});
        const newtodo= await todomodel.create({Task});
        res.status(200).json(newtodo);
    } catch (error) {
         res.status(500).json({messsage:error.messsage});
    }
}
 export const getitemsall=async(req,res)=>{
    try {
        const items=await todomodel.find();
    res.status(200).json(items); 
    } catch (error) {
        res.status(500).json({messsage:error.messsage});
        
    }
 }
 export const getitem=async(req,res)=>{
    try {
        const id=req.params.id;
        const item= await todomodel.findById(id);
        if(!item)
            return res.status(400).json({messsage:"not found"});
        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({messsage:error.messsage});
    }
 }
 export const updateItem=async(req,res)=>{
    try {
        
        const {Task}=req.body;
         const id=req.params.id;
         const item= await todomodel.findById(id);
         if(!item)
            return res.status(400).json({messsage:"not found"});
        const updatedItem= await todomodel.findByIdAndUpdate(id,{Task},{new:true})
         res.status(200).json("succeessfully update");
    } catch (error) {
         res.status(500).json({messsage:error.messsage});
    } }
export const deleteitem = async (req, res) => {
  try {
     const id=req.params.id;
    const deletedItem = await todomodel.findByIdAndDelete(id);
    if (!deletedItem)
         return res.status(400).json({ error: "Item not found" });
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
