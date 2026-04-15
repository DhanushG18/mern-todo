const Task = require('../models/Task');

exports.createTask = async (req,res)=>{
  const task = await Task.create({...req.body, user:req.user.id});
  res.json(task);
};

exports.getTasks = async (req,res)=>{
  const {page=1,limit=5,status} = req.query;
  const filter = { user:req.user.id };
  if(status) filter.status = status;

  const tasks = await Task.find(filter)
    .skip((page-1)*limit)
    .limit(Number(limit))
    .sort('-createdAt');

  res.json(tasks);
};

exports.updateTask = async (req,res)=>{
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(task);
};

exports.deleteTask = async (req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.json({msg:'Deleted'});
};