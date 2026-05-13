import { PartialDeep } from "type-fest";
import { ScrumboardComment } from "../ScrumboardApi";
/**
 * The comment model.
 */
declare function CommentModel(data: PartialDeep<ScrumboardComment>): ScrumboardComment;
export default CommentModel;
