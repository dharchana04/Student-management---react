function ConditionalCom(){
    return(
        <>
        <p> This is from conditional rendering......</p>
        {PaymentResponse.isLoggedIn ?
        (
            <div>Welcome Back!!!!!</div>
        )
        :
        (
            <div>Please Login!!!!!</div>
        )
        }
        </>
    )
}
export default ConditionalCom 
