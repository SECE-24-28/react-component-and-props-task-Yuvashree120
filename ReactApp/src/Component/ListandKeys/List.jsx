export default function List(){
    const arr=["text1","text2","text3"];
    return(
        <div>
            <h1> list example </h1>
            <ul>{
                
             arr.map((item, index) => (
             <li key={index}>{item}</li>))
                }
            </ul>
        </div>
    )
}