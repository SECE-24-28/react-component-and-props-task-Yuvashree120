export default function FormSubmit(){
    function handle(){
        event.preventDefault();
        alert("form submitted");
    }
    return (
        <>
        <form onSubmit={handle}>
            <input type ="text" />
            <button>submit</button>
        </form>
        </>
    );
}