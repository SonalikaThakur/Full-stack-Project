export default class construct extends React.Component {
    constructor(props){
        super(props);
        this.state={ count:0}
    }

    incrementcount(){ 
        this.setState({count:this.state.count+1});
    }
    
    render(){
        return(
            <div>
                <h1>Count using class component :{this.state.count}</h1>
                <button onClick={()=>this.incrementcount()}>Increment</button>
            </div>
        )
    }
}