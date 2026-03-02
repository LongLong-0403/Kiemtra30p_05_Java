let students = [
{ id: 1, name: "Nguyen Van A", score: 8.5, gender: "Nam" },
{ id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
{ id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
{ id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
{ id: 5, name: "Hoang Văn E", score: 3.8, gender: "Nam" }
];

function sortList(){
    const girlStudent = students.filter(student => student.gender=="Nữ"); 
   for(let i = 0 ; i<girlStudent.length; i++){
        for(let j = 0 ; j<girlStudent.length-1-i ; j++){
            if(girlStudent[j].score>students[j+1].score){
                let temp = girlStudent[j].score;
                girlStudent[j].score = girlStudent[j+1].score; 
                girlStudent[j].score = temp ; 
            }
        }
   }

   console.log(girlStudent);
   
   
   
    
}
sortList(); 

function goodStudent(){
    let studentAbove5 = students.filter(student => student.score >=5); 
    
    
    let nameStudent = studentAbove5.forEach(student => console.log(`Tên:${student.name}`)
    ); 
   
    console.log(nameStudent);
    
}
 console.log("Tên các học sinh có điểm lớn hơn 5");
    
goodStudent(); 

function avgScore(){
    let girls = students.filter(student=>student.gender =="Nữ"); 
    let boys = students.filter(student=>student.gender =="Nam"); 

    
    
    let totalScoreGirl = girls.reduce((acc,el) => {
        return acc+el.score ; 
    },0) ;
    let totalScoreBoy = boys.reduce((acc,el) => {
        return acc+el.score ; 
    },0) ;
   
    let avgScoreGirl = totalScoreGirl/girls.length ; 
    let avgScoreBoy = totalScoreBoy /boys.length ; 

    console.log("Điểm số trung bình của Nam là:"+avgScoreBoy.toFixed(1));
    console.log("Điểm số trung bình của Nữ là:"+avgScoreGirl.toFixed(1));

    


    
}
avgScore(); 