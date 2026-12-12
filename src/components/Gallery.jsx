import GalleryItem from "./GalleryItem";
function Gallery({ data }) {


    
    return (
        <ul>{data.map((item) => {

            return (
                <GalleryItem item = {item} key={item.id}/>

            )
        })}</ul>

    )
}


export default Gallery;