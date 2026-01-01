'use client';

import { Table, TD, TH, TR } from '@ag-media/react-pdf-table';
import { styles } from './styles'
import { Page, Text, View, Document, PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { tableData, totalData } from './data';

export default function InvoicePage() {
  const InvoicePdf = () => (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Company Name</Text>
            <Text style={{
              fontSize: 10,
            }}>1234 Street Rd.</Text>
            <Text style={{
              fontSize: 10,
            }}>City, State, ZIP</Text>
            <Text style={{
              fontSize: 10,
            }}>company@example.com</Text>

          </View>
          <View>
            <Text style={styles.textBold}>INVOICE</Text>
            <Text style={{
              fontSize: 10,
            }}>Invoice #INV-2026-001</Text>
            <Text style={{
              fontSize: 10,
            }}>27th Jan, 2026</Text>
          </View>
        </View>
        <View style={{
          marginBottom: 20,
        }}>
          <Text style={[styles.textBold, { marginBottom: 5 }]}>Bill To</Text>
          <Text style={{ fontSize: 10 }}>Client Name</Text>
          <Text style={{ fontSize: 10 }}>Client Address</Text>
          <Text style={{ fontSize: 10 }}>City, State, ZIP</Text>
        </View>

         {/* Render the table */}
        <Table style={styles.table}>
          <TH style={[styles.tableHeader, styles.textBold]}>
            <TD style={styles.td}>Description</TD>
            <TD style={styles.td}>Quantity</TD>
            <TD style={styles.td}>Unit Price</TD>
            <TD style={styles.td}>Total</TD>
          </TH>
          {tableData.map((item, index) => (
            <TR key={index}>
              <TD style={styles.td}>{item.description}</TD>
              <TD style={styles.td}>{item.quantity}</TD>
              <TD style={styles.td}>${item.unitPrice.toFixed(2)}</TD>
              <TD style={styles.td}>${item.total.toFixed(2)}</TD>
            </TR>
          ))}
        </Table>

        <View style={styles.totals}>
          <View
            style={{
              minWidth: "256px",
            }}
          >
            {totalData.map((item,index) => (
              <View
                key={index}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <Text style={item.label === "Total" ? styles.textBold : {}}>
                  {item.label}
                </Text>
                <Text style={item.label === "Total" ? styles.textBold : {}}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
  return (
    <div className="max-w-2xl mx-auto my-10">
      <div className="w-full h-[500px]">
        <PDFViewer width="100%" height="100%">
          <InvoicePdf />
        </PDFViewer>
      </div>
      <div className="mt-6 flex justify-center">
        <PDFDownloadLink document={<InvoicePdf />} fileName="invoice.pdf">
          <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300">
            Download PDF
          </button>
        </PDFDownloadLink>
      </div>
    </div>
  )
}
