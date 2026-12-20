
function Card({ heading, img, description, role, buttontext }) {
    return(
        <>
            <div>
                <h2>{heading}</h2>
                <h3>{role}</h3>
                <img src={img} width="500" height="500" />
                <p>{description}</p>
                <button>{buttontext}</button>
            </div>  
        </>
    )
}
export default Card