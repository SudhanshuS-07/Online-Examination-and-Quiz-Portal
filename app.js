const h = React.createElement;

const button = (label, onClick, extra={}) => h('button',{onClick,...extra},label);
class Login extends React.Component {
 constructor(props){super(props);this.state={name:'',id:''};}
 render(){const {onLogin}=this.props;const {name,id}=this.state;const setName=name=>this.setState({name}),setId=id=>this.setState({id});
 return h('section',{className:'panel narrow'},h('span',{className:'eyebrow'},'STUDENT ACCESS'),h('h1',null,'Welcome to ExamPortal'),h('p',null,'Enter your student details to begin.'),h('form',{onSubmit:e=>{e.preventDefault();if(name.trim()&&id.trim())onLogin({name:name.trim(),id:id.trim()});}},h('label',null,'Full name',h('input',{required:true,value:name,onChange:e=>setName(e.target.value),placeholder:'Enter your name'})),h('label',null,'Admission number',h('input',{required:true,value:id,onChange:e=>setId(e.target.value),placeholder:'Enter admission number'})),h('button',{type:'submit'},'Continue to instructions')),h('small',null,'Demo student identification • No password or server authentication'));
}}
function Instructions({student,onStart}) {
 return h('section',{className:'panel'},h('span',{className:'eyebrow'},'BEFORE YOU BEGIN'),h('h1',null,'Web Development Examination'),h('p',null,'Welcome, '+student.name+'. Read the instructions carefully.'),h('div',{className:'stats'},...['10 questions','10 minutes','10 marks'].map(x=>h('div',{key:x},x))),h('ul',null,...['Each question has one correct answer.','Each correct answer earns one mark; no negative marking.','Use Next, Previous or the question navigator to change answers.','The exam submits automatically when time expires.','Review your answers after submission.'].map(x=>h('li',{key:x},x))),button('Start examination',onStart));
}
function Question({question,index,selected,onSelect}) {
 return h('div',null,h('span',{className:'eyebrow'},`QUESTION ${index+1} OF ${questions.length}`),h('h2',null,question[0]),h('div',{className:'options'},...question[1].map((option,i)=>h('label',{key:i,className:'option '+(selected===i?'selected':'')},h('input',{type:'radio',name:'question',checked:selected===i,onChange:()=>onSelect(i)}),String.fromCharCode(65+i)+'. '+option))));
}
function Timer({seconds}) {return h('div',{className:'timer',role:'timer'},`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`);}
class Exam extends React.Component {
 constructor(props){super(props);this.state={index:0,answers:Array(questions.length).fill(null),seconds:600};}
 componentDidMount(){this.deadline=Date.now()+600000;this.timer=setInterval(()=>{const seconds=Math.max(0,Math.ceil((this.deadline-Date.now())/1000));this.setState({seconds});if(seconds===0){clearInterval(this.timer);this.props.onFinish(this.state.answers);}},250);}
 componentWillUnmount(){clearInterval(this.timer);}
 render(){const {student,onFinish}=this.props;const {index,answers,seconds}=this.state;const setIndex=index=>this.setState({index}),setAnswers=fn=>this.setState(old=>({answers:fn(old.answers)}));
 const answered=answers.filter(x=>x!==null).length;
 return h('div',{className:'exam'},h('section',{className:'panel'},h('div',{className:'between'},h('div',null,h('span',{className:'eyebrow'},'LIVE EXAM'),h('p',null,student.name)),h(Timer,{seconds})),h('progress',{max:questions.length,value:answered}),h(Question,{question:questions[index],index,selected:answers[index],onSelect:value=>setAnswers(old=>old.map((x,i)=>i===index?value:x))}),h('div',{className:'between'},button('Previous',()=>setIndex(index-1),{disabled:index===0,className:'secondary'}),button('Clear answer',()=>setAnswers(old=>old.map((x,i)=>i===index?null:x)),{className:'secondary'}),button('Next',()=>setIndex(index+1),{disabled:index===questions.length-1}))),h('aside',{className:'panel'},h('h2',null,'Question navigator'),h('p',null,`${answered} of ${questions.length} answered`),h('div',{className:'navigator'},...questions.map((q,i)=>button(i+1,()=>setIndex(i),{key:i,className:(answers[i]!==null?'answered ':'')+(index===i?'current':'')}))),h('p',{className:'legend'},'Green: answered · Blue outline: current'),button('Submit examination',()=>{if(window.confirm('Submit your examination now?'))onFinish(answers);},{className:'wide'})));
}}
function AnswerReview({answers}) {return h('div',null,h('h2',null,'Answer review'),...questions.map((q,i)=>h('article',{key:i,className:'review '+(answers[i]===q[2]?'correct':answers[i]===null?'skipped':'wrong')},h('strong',null,`${i+1}. ${q[0]}`),h('p',null,'Your answer: '+(answers[i]===null?'Not answered':q[1][answers[i]])),h('p',null,'Correct answer: '+q[1][q[2]]))));}
function Result({student,answers,onRestart}) {
 const score=questions.filter((q,i)=>answers[i]===q[2]).length, skipped=answers.filter(x=>x===null).length;
 return h('section',{className:'panel'},h('span',{className:'eyebrow'},'EXAMINATION COMPLETE'),h('h1',null,'Your results'),h('p',null,student.name+' · '+student.id),h('div',{className:'score'},`${score*100/questions.length}%`,h('small',null,`${score} / ${questions.length} marks`)),h('div',{className:'stats'},h('div',null,score+' Correct'),h('div',null,(questions.length-score-skipped)+' Incorrect'),h('div',null,skipped+' Unanswered')),button('Retake examination',onRestart),h(AnswerReview,{answers}));
}
class App extends React.Component {constructor(props){super(props);this.state={page:'login',student:null,answers:[]};}render(){const {page,student,answers}=this.state;return h('div',null,h('header',null,h('strong',null,'ExamPortal'),h('span',null,'Frontend Development • Student assessment')),h('main',null,page==='login'?h(Login,{onLogin:student=>this.setState({student,page:'instructions'})}):page==='instructions'?h(Instructions,{student,onStart:()=>this.setState({page:'exam'})}):page==='exam'?h(Exam,{student,onFinish:answers=>this.setState({answers,page:'result'})}):h(Result,{student,answers,onRestart:()=>this.setState({page:'instructions'})})),h('footer',null,'ExamPortal · Academic demonstration'));}}

ReactDOM.render(h(App),document.getElementById('root'));
