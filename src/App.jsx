import "./style.css";
import {useState} from "react";
import icon from './assets/images/icon-arrow.svg'


function App(){
    
    const [day,setDay] = useState('');
    const [month,setMonth] = useState('');
    const [year,setYear] = useState('');
    const [isValid, setIsValid] = useState({d:true,m:true,y:true});
    const [submitted,setSubmitted] = useState(false);
    const [age , setAge] = useState({years : 0, months:0,days:0});

    // 31 months
    const m1 = [1,3,5,7,8,10,12];
    // 30 months
    const m0 = [4,6,9,11];

    const validDay = (d,m) => {

        const dayNum = Number(d);
        const monthNum = Number(m);

        if(m1.includes(monthNum) && dayNum >= 1 && dayNum <= 31) return true;
        else if(m0.includes(monthNum) && dayNum >= 1 && dayNum <= 30) return true;
        else if(monthNum === 2 && dayNum >= 1 && dayNum <=29) return true;
        else return false;

        // if(m1.includes(month) && 1>= day >=31 ) return true;
        // else if(m2.includes(month) && 1>= day >=30 ) return true;
        // else if(month == 2 && 1>= day >=29 ) return true;
        // else return false;
    }

    const checkDate = () => {
        const dayNum = Number(day);
        const monthNum = Number(month);
        const yearNum = Number(year);

        let d = validDay(day,month);
        let m = monthNum >= 1 && monthNum <= 12;
        let y = yearNum <= 2025 && yearNum > 0;

        setIsValid({d,m,y});
        setSubmitted(true);

        if(d && m && y){
            const calcedAge = calcAge(dayNum,monthNum,yearNum);
            setAge(calcedAge);
        }

        // if(year > 2025) y = false;
        // if(1> month > 12) m = false;
        // if(!validDay) d = false;
    }

    const calcAge = (day, month, year) =>{
        const today = new Date();
        const currDay = today.getDay();
        const currMon = today.getMonth() + 1;
        const currYear = today.getFullYear();

        let years = currYear - year;
        let months = currMon - month;
        let days = currDay - day; 

        // Adjust if days are negative
        if(days < 0) {
            months--;
            // Get days in previous month
            const previousMonth = currMon === 1 ? 12 : currMon - 1;
            const daysInPreviousMonth = new Date(currYear, previousMonth, 0).getDate();
            days += daysInPreviousMonth;
        }

        // Adjust if months are negative
        if(months < 0) {
            years--;
            months += 12;
        }

        return {years,months,days};
    }

    return(
        <div className="container">
            <div className="input">
                <div className={isValid.d ? '':'error'}>
                    <label htmlFor="day">day</label>
                    <input id="day" type="number" max={31} min={1} placeholder="DD" value={day} onChange={(e) => setDay(e.target.value)} required/>
                    {submitted && !isValid.d && <p className="error">Must be a valid day</p>}
                </div>

                <div className={isValid.m ? '':'error'}>
                    <label htmlFor="month">month</label>
                    <input id="month" type="number" max={12} min={1} placeholder="MM" value={month} onChange={(e) => setMonth(e.target.value)} required/>
                    {submitted && !isValid.m && <p className="error">Must be a valid month</p>}
                </div>

                <div className={isValid.y ? '':'error'}>
                    <label htmlFor="year">year</label>
                    <input id="year" type="number" max={2025} min={0} placeholder="YYYY" value={year} onChange={(e) => setYear(e.target.value)} required/>
                    {submitted && !isValid.y && <p className="error">Must be in the past</p>}
                </div>
            </div>
            <div className="submit">
                <hr />
                <button onClick={checkDate}>
                    <img src={icon} alt="Submit"/>
                </button>
            </div>
            <div className="result">
                {submitted && isValid.d && isValid.m && isValid.y ? (
                    <>
                        <p>{age.years} years</p>
                        <p>{age.months} months</p>
                        <p>{age.days} days</p>
                    </>
                ):(
                    <>
                        <p>__ years</p>
                        <p>__ months</p>
                        <p>__ days</p>
                    </>
                )}
            </div>
        </div>
    )
}

export default App;