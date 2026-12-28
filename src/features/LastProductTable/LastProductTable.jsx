import { Link } from "react-router";
import Table from "./../../components/common/Table/Table";
import TableHead from "./../../components/common/Table/elements/TableHead";
import TableHeadCell from "./../../components/common/Table/elements/TableHeadCell";
import TableBody from "./../../components/common/Table/elements/TableBody";
import TableRow from "./../../components/common/Table/elements/TableRow";
import { MdOpenInNew } from "react-icons/md";
import { products, productsTableHeadRow } from "../../data/products";
import TableCell from "../../components/common/Table/elements/TableCell";
import clsx from "clsx";

const LastProductTable = () => {
  const Buttons = () => {
    return (
      <Link
        to={"/products"}
        className="underline hover:text-blue-400 text-blue-500 flex-center gap-1"
      >
        <span>صفحه محصولات</span>
        <MdOpenInNew />
      </Link>
    );
  };

  return (
    <div>
      <Table header={{ title: "لیست محصولات", Buttons: Buttons }}>
        <TableHead>
          {productsTableHeadRow.map((row) => (
            <TableHeadCell key={row}>{row}</TableHeadCell>
          ))}
        </TableHead>

        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.id.slice(0, 10)}...</TableCell>
              <TableCell>{product.title}</TableCell>
              <TableCell>
                <p
                  className={clsx(
                    product.isPublished ? "success-badge" : "danger-badge",
                    "badge"
                  )}
                >
                  {product.isPublished ? "عمومی" : "خصوصی"}
                </p>
              </TableCell>
              <TableCell>
                <span>{product.price.toLocaleString("fa-IR")}</span> تومان
              </TableCell>
              <TableCell>عملیات</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default LastProductTable;
