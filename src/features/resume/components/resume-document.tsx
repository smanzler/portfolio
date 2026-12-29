import { Document, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { resume } from "@/features/resume/lib/resume";

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontFamily: "Times-Roman",
    fontSize: 10,
    lineHeight: 1.14,
  },
  section: { marginTop: 11, paddingTop: 6, borderTopWidth: 0.75, borderTopColor: "#000" },
  heading: { fontFamily: "Times-Bold", fontSize: 12, marginBottom: 3.5 },
  entries: { gap: 5 },
  entryTitle: { marginBottom: 2 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  bullet: { flexDirection: "row" },
  marker: { width: 18 },
  fill: { flex: 1 },
  bold: { fontFamily: "Times-Bold" },
  italic: { fontFamily: "Times-Italic" },
  link: { color: "#1155cc", textDecoration: "underline" },
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{title}</Text>
      {children}
    </View>
  );
}

function Bullets({ items }: { items: string[] }) {
  return items.map((item) => (
    <View key={item} style={styles.bullet}>
      <Text style={styles.marker}>-</Text>
      <Text style={styles.fill}>{item}</Text>
    </View>
  ));
}

export function ResumeDocument() {
  const { education } = resume;

  return (
    // A fixed date keeps the output identical between builds.
    <Document
      title={`${resume.name} - Resume`}
      author={resume.name}
      language="en-US"
      creationDate={new Date(0)}
    >
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.heading}>{resume.name}</Text>
        {resume.details.map((detail) => (
          <Text key={detail}>{detail}</Text>
        ))}
        {resume.links.map(({ label, href }) => (
          <Text key={label}>
            {label}:{" "}
            <Link src={href} style={styles.link}>
              {href.replace("https://", "")}
            </Link>
          </Text>
        ))}

        <Section title="Education">
          <Text>
            <Text style={styles.bold}>{education.school}</Text> |{" "}
            <Text style={styles.italic}>{education.location}</Text>
          </Text>
          <Text>{education.degree}</Text>
          <View style={styles.row}>
            <Text>{education.honors}</Text>
            <Text>{education.date}</Text>
          </View>
        </Section>

        <Section title="Professional Summary">
          <Text>{resume.summary}</Text>
        </Section>

        <Section title="Skills">
          {resume.skills.map(({ label, items }) => (
            <Text key={label}>
              <Text style={styles.bold}>{label}:</Text> {items}
            </Text>
          ))}
        </Section>

        <Section title="Experience">
          <View style={styles.entries}>
            {resume.experience.map(({ company, role, dates, bullets }) => (
              <View key={company}>
                <View style={[styles.row, styles.entryTitle]}>
                  <Text>
                    <Text style={styles.bold}>{company}</Text> |{" "}
                    <Text style={styles.italic}>{role}</Text>
                  </Text>
                  <Text>{dates}</Text>
                </View>
                <Bullets items={bullets} />
              </View>
            ))}
          </View>
        </Section>

        <Section title="Projects">
          <View style={styles.entries}>
            {resume.projects.map(({ name, kind, links, bullets }) => (
              <View key={name}>
                <Text style={styles.entryTitle}>
                  <Text style={styles.bold}>{name}</Text> | <Text style={styles.italic}>{kind}</Text>
                  {links.map(({ label, href }) => (
                    <Text key={label}>
                      {" | "}
                      <Link src={href} style={styles.link}>
                        {label}
                      </Link>
                    </Text>
                  ))}
                </Text>
                <Bullets items={bullets} />
              </View>
            ))}
          </View>
        </Section>
      </Page>
    </Document>
  );
}
