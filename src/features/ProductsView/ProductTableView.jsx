import TableBody from "../../components/common/Table/elements/TableBody";
import TableCell from "../../components/common/Table/elements/TableCell";
import TableHead from "../../components/common/Table/elements/TableHead";
import TableHeadCell from "../../components/common/Table/elements/TableHeadCell";
import TableRow from "../../components/common/Table/elements/TableRow";
import Table from "../../components/common/Table/Table";

const ProductTableView = ({ products, setProducts }) => {
  console.log(products);

  return (
    <Table
      header={{ title: "لیست محصولات" }}
      pagination={{ itemsPerPage: 8, items: products, setItems: setProducts }}
    >
      <TableHead>
        <TableHeadCell></TableHeadCell>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell></TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default ProductTableView;
