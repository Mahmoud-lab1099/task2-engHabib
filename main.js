





const students = [
    {
      name: "Ahmed",
      age: 17,
      grade: "A",
      subject: "Math",
      teacher: "Mr. Khaled",
      isPresent: true,
      absences: 1,
      score: 92,
    },
    {
      name: "Mahmoud",
      age: 18,
      grade: "B",
      subject: "Physics",
      teacher: "Ms. Salma",
      isPresent: true,
      absences: 2,
      score: 85,
    },
    {
      name: "Sara",
      age: 17,
      grade: "A+",
      subject: "English",
      teacher: "Mr. Tamer",
      isPresent: false,
      absences: 0,
      score: 98,
    },
    {
      name: "Omar",
      age: 16,
      grade: "C",
      subject: "History",
      teacher: "Mrs. Dina",
      isPresent: false,
      absences: 4,
      score: 67,
    },
    {
      name: "Nour",
      age: 17,
      grade: "B+",
      subject: "Biology",
      teacher: "Mr. Yasser",
      isPresent: true,
      absences: 1,
      score: 89,
    },
    {
      name: "Youssef",
      age: 18,
      grade: "A-",
      subject: "Chemistry",
      teacher: "Ms. Fatma",
      isPresent: true,
      absences: 0,
      score: 91,
    },
    {
      name: "Hala",
      age: 16,
      grade: "C+",
      subject: "Geography",
      teacher: "Mr. Ahmed",
      isPresent: false,
      absences: 3,
      score: 72,
    },
  ];

  let i =  0 ;
  let topStudents = 0 ;
  let absenceStudent = 0 ; 

  while (i < students.length) {
    
  
    if (students[i].isPresent === false) {
      absenceStudent ++ 
    }
  
    if (students[i].score > 90 )
    topStudents ++
  
    
    i++
  }
  

  
document.write(`
    <div class="header">
      <h2 class = "heading">قائمة الطلاب</h2>
      <div class = "subDiv">
      <h3 class = "subHeader"> عدد الغائبين : ${absenceStudent}</h3>
      <h3 class = "subHeader2">    عدد المتفوقين : ${topStudents}</h3>
      </div>
      
    </div>
    `);

  document.write('<div class="container"><div class="row mainCard">');



  
for (const student of students) {

  let excelentStudent = "" ;
  if (student.isPresent && student.score >= 90){
      excelentStudent = `<a href="#" class="btn excelentStudent btn-primary">طالب متفوق <i class="fa-solid fa-diploma"></i></a>`
  }else if (student.absences > 3 || student.score < 50){
      excelentStudent = `<a href="#" class="btn needTrack btn-primary">يحتاج متابعة <i class="fa-solid triangle fa-triangle-exclamation"></i></a>`
  } else {
    excelentStudent = `<a href="#" class="btn newStudent btn-primary"> طالب جديد <span><i class="fa-solid fa-book"></i></span></a>`
  }


  let studentGrade = "";
  switch (student.grade) {
    case "A":
      studentGrade = `<a href="#" class="btn momtaz btn-primary">ممتاز  </a>`
      break;
    
    case "A+":
      studentGrade = `<a href="#" class="btn momtazgedan btn-primary"> ممتاز جدا جدا </a>`
      break;
  
    case "A-":
      studentGrade = `<a href="#" class="btn veryGood btn-primary">  جيد جدا </a>`
      break;

    case "B+":
      studentGrade = `<a href="#" class="btn good btn-primary"> جيد  </a>`
      break;
    
    case "B":
      studentGrade = `<a href="#" class="btn makboul btn-primary"> مقبول  </a>`
      break;

    case "C+":
      studentGrade = `<a href="#" class="btn underMideum btn-primary"> تحت المتوسط  </a>`
      break;

    case "C":
      studentGrade = `<a href="#" class="btn weak btn-primary"> ضعيف   </a>`
      break;

    default:
      studentGrade = `<a href="#" class="btn btn-primary"> غير مصتف     </a>`
      break;
  }

  
  
  
  

  
  
    document.write (`
      
    <div>
    <div class = " col-lg-3 col-md-3 col-sm-6 m-4 bg-white">
              <div class="card  h-100  ">
              <h5 class="studentName b-g-w " >${student.name}</h5>
              <hr/>
              <p class="category bg-white"> <span>${student.age}</span> : العمر </p>
              <p class="description"> <span>${student.grade}</span> : الدرجة</p>
                  <p class="price"> <span>${student.subject}</span>: المادة </p>
                  <p class="price">   <span>${student.teacher}</span>: المعلم </p>
                  <p class="price"> <span>${student.isPresent}</span> :الحضور </p>
                  <p class="price"> <span>${student.absences}</span> : الغيابات </p>
                  <p class="price"> <span>${student.score}</span> : النتيجة </p>
                  <p> ${excelentStudent}</p>
                  <p class = "momtaz2">${studentGrade}</p>
                  
              </div>
        
      <div>

    
      
      
      </div>
    </div>
    </div>
    `)

  

}




document.write('</div></div>');

