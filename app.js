const h = React.createElement;

const button = (label, onClick, extra={}) => h('button',{onClick,...extra},label);
class Login extends React.Component {
 constructor(props){super(props);this.state={name:'',id:''};}
 render(){const {onLogin}=this.props;const {name,id}=this.state;const setName=name=>this.setState({name}),setId=id=>this.setState({id});
 return h('section',{className:'panel narrow'},h('span',{className:'eyebrow'},'STUDENT ACCESS'),h('h1',null,'Welcome to ExamPortal'),h('p',null,'Enter your student details to begin.'),h('form',{onSubmit:e=>{e.preventDefault();if(name.trim()&&id.trim())onLogin({name:name.trim(),id:id.trim()});}},h('label',null,'Full name',h('input',{required:true,value:name,onChange:e=>setName(e.target.value),placeholder:'Enter your name'})),h('label',null,'Admission number',h('input',{required:true,value:id,onChange:e=>setId(e.target.value),placeholder:'Enter admission number'})),h('button',{type:'submit'},'Choose subject')),h('small',null,'Demo student identification • No password or server authentication'));
}}
function Subjects({student,onChoose}) {
 return h('section',{className:'panel'},
  h('span',{className:'eyebrow'},'SUBJECT SELECTION'),
  h('h1',null,'Choose your subject'),
  h('p',null,'Welcome, '+student.name+'. Select a quiz to begin.'),
  h('div',{className:'subject-grid'},...subjects.map(subject=>
   h('article',{key:subject.name,className:'subject-card'},
    h('h2',null,subject.name),
    h('p',null,subject.questions.length+' questions · '+subject.minutes+' minutes'),
    button('Select subject',()=>onChoose(subject))
   )
  ))
 );
}
function Instructions({student,subject,onStart,onBack}) {
 return h('section',{className:'panel'},h('span',{className:'eyebrow'},'BEFORE YOU BEGIN'),h('h1',null,subject.name+' Examination'),h('p',null,'Welcome, '+student.name+'. Read the instructions carefully.'),h('div',{className:'stats'},...[subject.questions.length+' questions',subject.minutes+' minutes',subject.questions.length+' marks'].map(x=>h('div',{key:x},x))),h('ul',null,...['Each question has one correct answer.','Each correct answer earns one mark; no negative marking.','Use Next, Previous or the question navigator to change answers.','The exam submits automatically when time expires.','Review your answers after submission.'].map(x=>h('li',{key:x},x))),h('div',{className:'between'},button('Back to subjects',onBack,{className:'secondary'}),button('Start examination',onStart)));
}
function Question({question,index,total,selected,onSelect}) {
 return h('div',null,h('span',{className:'eyebrow'},`QUESTION ${index+1} OF ${total}`),h('h2',null,question[0]),h('div',{className:'options'},...question[1].map((option,i)=>h('label',{key:i,className:'option '+(selected===i?'selected':'')},h('input',{type:'radio',name:'question',checked:selected===i,onChange:()=>onSelect(i)}),String.fromCharCode(65+i)+'. '+option))));
}
function Timer({seconds}) {return h('div',{className:'timer',role:'timer'},`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`);}
class Exam extends React.Component {
 constructor(props){super(props);this.state={index:0,answers:Array(props.subject.questions.length).fill(null),seconds:props.subject.minutes*60};}
 componentDidMount(){this.deadline=Date.now()+this.props.subject.minutes*60000;this.timer=setInterval(()=>{const seconds=Math.max(0,Math.ceil((this.deadline-Date.now())/1000));this.setState({seconds});if(seconds===0){clearInterval(this.timer);this.props.onFinish(this.state.answers);}},250);}
 componentWillUnmount(){clearInterval(this.timer);}
 render(){const {student,subject,onFinish}=this.props;const questions=subject.questions;const {index,answers,seconds}=this.state;const setIndex=index=>this.setState({index}),setAnswers=fn=>this.setState(old=>({answers:fn(old.answers)}));
 const answered=answers.filter(x=>x!==null).length;
 return h('div',{className:'exam'},h('section',{className:'panel'},h('div',{className:'between'},h('div',null,h('span',{className:'eyebrow'},subject.name.toUpperCase()+' EXAM'),h('p',null,student.name)),h(Timer,{seconds})),h('progress',{max:questions.length,value:answered}),h(Question,{question:questions[index],index,total:questions.length,selected:answers[index],onSelect:value=>setAnswers(old=>old.map((x,i)=>i===index?value:x))}),h('div',{className:'between'},button('Previous',()=>setIndex(index-1),{disabled:index===0,className:'secondary'}),button('Clear answer',()=>setAnswers(old=>old.map((x,i)=>i===index?null:x)),{className:'secondary'}),button('Next',()=>setIndex(index+1),{disabled:index===questions.length-1}))),h('aside',{className:'panel'},h('h2',null,'Question navigator'),h('p',null,`${answered} of ${questions.length} answered`),h('div',{className:'navigator'},...questions.map((q,i)=>button(i+1,()=>setIndex(i),{key:i,className:(answers[i]!==null?'answered ':'')+(index===i?'current':'')}))),h('p',{className:'legend'},'Green: answered · Blue outline: current'),button('Submit examination',()=>{if(window.confirm('Submit your examination now?'))onFinish(answers);},{className:'wide'})));
}}
function AnswerReview({answers,questions}) {return h('div',null,h('h2',null,'Answer review'),...questions.map((q,i)=>h('article',{key:i,className:'review '+(answers[i]===q[2]?'correct':answers[i]===null?'skipped':'wrong')},h('strong',null,`${i+1}. ${q[0]}`),h('p',null,'Your answer: '+(answers[i]===null?'Not answered':q[1][answers[i]])),h('p',null,'Correct answer: '+q[1][q[2]]))));}
function Result({student,subject,answers,onRestart,onSubjects}) {
 const questions=subject.questions;
 const score=questions.filter((q,i)=>answers[i]===q[2]).length, skipped=answers.filter(x=>x===null).length;
 return h('section',{className:'panel'},h('span',{className:'eyebrow'},'EXAMINATION COMPLETE'),h('h1',null,subject.name+' results'),h('p',null,student.name+' · '+student.id),h('div',{className:'score'},`${score*100/questions.length}%`,h('small',null,`${score} / ${questions.length} marks`)),h('div',{className:'stats'},h('div',null,score+' Correct'),h('div',null,(questions.length-score-skipped)+' Incorrect'),h('div',null,skipped+' Unanswered')),h('div',{className:'between'},button('Retake examination',onRestart),button('Choose another subject',onSubjects,{className:'secondary'})),h(AnswerReview,{answers,questions}));
}
class App extends React.Component {
 constructor(props) {
  super(props);
  this.state={page:'login',student:null,subject:null,answers:[]};
 }
 render() {
  const {page,student,subject,answers}=this.state;
  const chooseSubjects=()=>this.setState({page:'subjects',subject:null,answers:[]});
  let screen;
  if(page==='login') screen=h(Login,{onLogin:student=>this.setState({student,page:'subjects'})});
  else if(page==='subjects') screen=h(Subjects,{student,onChoose:subject=>this.setState({subject,page:'instructions',answers:[]})});
  else if(page==='instructions') screen=h(Instructions,{student,subject,onBack:chooseSubjects,onStart:()=>this.setState({page:'exam'})});
  else if(page==='exam') screen=h(Exam,{student,subject,onFinish:answers=>this.setState({answers,page:'result'})});
  else screen=h(Result,{student,subject,answers,onRestart:()=>this.setState({page:'instructions',answers:[]}),onSubjects:chooseSubjects});
  return h('div',null,h('header',null,h('strong',null,'ExamPortal'),h('span',null,'Subject-wise student assessment')),h('main',null,screen),h('footer',null,'ExamPortal · Academic demonstration'));
 }
}
ReactDOM.render(h(App),document.getElementById('root'));
