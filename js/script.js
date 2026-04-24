function getvalue(){
    var v = document.querySelector(".inp").value;
    localStorage.setItem("intvalue" , v);
        }
        function sendAbsence() {
            var absences = '';
            var studentNames = document.getElementsByClassName('name');
            for (var i = 0; i < studentNames.length; i++) {
                if (studentNames[i].innerHTML === 'Habiba' || studentNames[i].innerHTML === 'Malak' || studentNames[i].innerHTML === 'Sohila' || 
                studentNames[i].innerHTML === 'Farah' || studentNames[i].innerHTML === 'Ahmed' || studentNames[i].innerHTML === 'Mohamed'|| 
                studentNames[i].innerHTML === 'Ali'|| studentNames[i].innerHTML === 'Marwan' ) {
                    var checkboxes = studentNames[i].parentNode.getElementsByTagName('input');
                    var daysAbsent = 0;
                    for (var j = 0; j < checkboxes.length; j++) {
                        if (checkboxes[j].checked) {
                            daysAbsent++;
                        }
                    }
                    if (daysAbsent >= 15) {
                        alert(studentNames[i].innerHTML + "  won't attend the exam because he been absent formore than 15days.");
                    } else {
                        absences += studentNames[i].innerHTML + ' absent for ' + daysAbsent + ' days.\n';
                    }
                }
            }
            alert(absences);
        }
    