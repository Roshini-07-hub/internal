const homelist=(req,res)=>{
    res.render('index',{title:'Roshini Rao'});
}
const locationInfo=(req,res)=>{
    res.render('index',{title:'Location Info'});
}
const addReview=(req,res)=>{
    res.render('index',{title:'Add Review'});
};
module.exports={
    homelist,
    locationInfo,
    addReview
};