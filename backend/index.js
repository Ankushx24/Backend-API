const express =require ('express');
const app=express();
const port =3000;
app.use(express.json());

const data=[
    {id:1,name:"john",age:30},
    {id:2,name:'jane',age:25},
    {id:3,name:'doe',agr:35}
];
app.get('/',(req,res)=>{
    res.send('Hello World');
});

app.get('/getdata',(req,res)=>{
    res.json(data);
});

// app.post('/savedata',(req,res)=>{
//     const newData=req.body;
//     data.push(newData);
//     res.json({message:'data added successfully',data: newData});
// });


app.post('/savedata', (req, res) => {
  const newData = req.body;
  data.push(newData);
  res.json({ message: 'Data added successfully', data: newData });
});

app.delete('/deletedata/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const index=data.findIndex(item=>item.id===id);
    if(index!==-1){
        data.splice(index,1);
        res.json({message:'Data deleted successfully'});
    }else{
        res.status(404).json({messsage:'Data not found'});
    }
});

app.put('/updatedata/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const updateData=req.body;
    const index=data.findIndex(item=>item.id===id);
    if(index!==-1){
        data[index]=updateData;
        res.json({message:'Data updated successfully',data:data[index]});
    }else{
        res.status(404).json({message:'Data not found'});
    }
})


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});