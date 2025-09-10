import { useParams } from "react-router"

export default function Note() {
    const { noteId } = useParams()
    return (
        <div>
            <h1>Note Editor {noteId}</h1>
        </div>
    )
}