/* Đưa tranh vẽ sẵn (chuỗi SVG trong src/art) vào React. Chỉ dùng cho tranh của mình, không dùng cho chữ người dùng nhập. */

/** Một tranh <svg> trọn vẹn. */
export const Art = ({ svg }) => <tranh-svg dangerouslySetInnerHTML={{ __html: svg }} />;

/** Vài nét vẽ đặt bên trong một <svg> khác. */
export const Strokes = ({ svg, ...props }) => <g {...props} dangerouslySetInnerHTML={{ __html: svg }} />;
