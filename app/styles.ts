import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    backgroundColor: 'white',
    color:'#262626',
    fontFamily:'Helvetica',
    fontSize:12,
    padding:"30px 50px",
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottom: '2px solid #000',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  textBold: {
    fontFamily: 'Helvetica-Bold',
  },
  table: {
    width: "100%",
    borderColor: "1px solid #222222",
    margin: "10px 0",
  },
  tableHeader: {
    backgroundColor: "#e5e5e5",
  },
  td: {
    padding: 6,
    fontSize: 10
  },
  totals: {
    display: "flex",
    alignItems: "flex-end",
  },
})