export const metadata = {
  title: "Future Technology & Tech Stack — Rspace Infotech",
  description:
    "Data Engineering with AI — the complete technology stack taught at Rspace Infotech Pune.",
};

const categories = [
  {
    title: "Programming Languages",
    items: [
      { icon: "🐍", name: "Python" },
      { icon: "🔴", name: "Scala" },
      { icon: "☕", name: "Java" },
      { icon: "🗃️", name: "SQL" },
    ],
  },
  {
    title: "Big Data & Processing",
    items: [
      { icon: "⚡", name: "Apache Spark" },
      { icon: "🐘", name: "Hadoop" },
      { icon: "🌊", name: "Flink" },
      { icon: "🐝", name: "Hive" },
      { icon: "🐷", name: "Pig" },
      { icon: "⛈️", name: "Storm" },
    ],
  },
  {
    title: "Data Storage / Databases",
    items: [
      { icon: "📦", name: "Amazon S3" },
      { icon: "☁️", name: "GCS" },
      { icon: "🔵", name: "Azure Data Lake" },
      { icon: "🐘", name: "PostgreSQL" },
      { icon: "🐬", name: "MySQL" },
      { icon: "🍃", name: "MongoDB" },
    ],
  },
  {
    title: "Data Warehouse",
    items: [
      { icon: "🟥", name: "Amazon Redshift" },
      { icon: "📊", name: "BigQuery" },
      { icon: "❄️", name: "Snowflake" },
      { icon: "🔷", name: "Synapse" },
      { icon: "🏛️", name: "Teradata" },
      { icon: "🔴", name: "Oracle" },
    ],
  },
  {
    title: "Data Ingestion / Integration",
    items: [
      { icon: "📨", name: "Kafka" },
      { icon: "🔄", name: "NiFi" },
      { icon: "🧩", name: "AWS Glue" },
      { icon: "🔗", name: "Fivetran" },
      { icon: "✈️", name: "Airbyte" },
      { icon: "🛠️", name: "Talend" },
    ],
  },
  {
    title: "Orchestration / Workflow",
    items: [
      { icon: "🌬️", name: "Airflow" },
      { icon: "📐", name: "Prefect" },
      { icon: "🎯", name: "Dagster" },
      { icon: "🟢", name: "Luigi" },
      { icon: "⚙️", name: "Step Functions" },
      { icon: "📅", name: "Oozie" },
    ],
  },
  {
    title: "File Formats",
    items: [
      { icon: "📄", name: "Parquet" },
      { icon: "📋", name: "Avro" },
      { icon: "📗", name: "ORC" },
      { icon: "{ }", name: "JSON" },
      { icon: "📑", name: "CSV" },
      { icon: "📰", name: "XML" },
    ],
  },
  {
    title: "Stream Processing",
    items: [
      { icon: "📡", name: "Kafka Streams" },
      { icon: "🌊", name: "Flink" },
      { icon: "⛈️", name: "Storm" },
      { icon: "💧", name: "Dataflow" },
      { icon: "🔥", name: "Kinesis" },
      { icon: "📈", name: "Azure Stream Analytics" },
    ],
  },
  {
    title: "Data Transformation / ETL",
    items: [
      { icon: "🔧", name: "dbt" },
      { icon: "⚡", name: "Spark SQL" },
      { icon: "🧱", name: "Databricks" },
      { icon: "🧩", name: "AWS Glue" },
      { icon: "🛠️", name: "Talend" },
      { icon: "🏭", name: "Informatica" },
    ],
  },
  {
    title: "Metadata & Catalog",
    items: [
      { icon: "🗺️", name: "Apache Atlas" },
      { icon: "📚", name: "Glue Catalog" },
      { icon: "🔍", name: "Google Data Catalog" },
      { icon: "🧭", name: "Amundsen" },
      { icon: "🗂️", name: "DataHub" },
      { icon: "🐝", name: "Hive Metastore" },
    ],
  },
  {
    title: "Monitoring & Observability",
    items: [
      { icon: "🔥", name: "Prometheus" },
      { icon: "📉", name: "Grafana" },
      { icon: "🐶", name: "Datadog" },
      { icon: "🗺️", name: "Apache Atlas" },
      { icon: "🎲", name: "Monte Carlo" },
      { icon: "✅", name: "Great Expectations" },
    ],
  },
  {
    title: "Environments / Cloud",
    items: [
      { icon: "🟧", name: "AWS" },
      { icon: "🔵", name: "Google Cloud" },
      { icon: "🟦", name: "Microsoft Azure" },
      { icon: "🧱", name: "Databricks" },
      { icon: "🔷", name: "Azure Databricks" },
      { icon: "⚙️", name: "Dataproc" },
    ],
  },
];

export default function FutureTechPage() {
  return (
    <div>
      <section className="bg-grad-soft border-b border-border py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="eyebrow mb-4">Future Technology</div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-navy max-w-3xl">
            Data Engineering Technologies & Packages
          </h1>
          <p className="text-muted mt-4 max-w-xl text-lg">
            Learn the essential tools to become a Data Engineer — programming,
            big data, cloud platforms, orchestration, monitoring and more — all
            with AI.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => (
              <div key={cat.title} className="card p-6">
                <h3 className="font-display font-bold text-navy mb-4 text-sm uppercase tracking-wide">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-surface border border-border px-2.5 py-1.5 rounded-full text-navy-soft"
                    >
                      <span className="text-sm leading-none" aria-hidden>
                        {item.icon}
                      </span>
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-navy rounded-3xl p-8 md:p-10 text-white">
            <h3 className="font-display text-2xl font-bold mb-4">
              Key Skills You Will Master
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm">
              {[
                { icon: "💻", text: "SQL & Programming (Python / Scala / Java)" },
                { icon: "📐", text: "Data Modeling & Database Design" },
                { icon: "🔄", text: "ETL / ELT & Data Pipelines" },
                { icon: "📊", text: "Big Data Technologies" },
                { icon: "☁️", text: "Cloud Platforms (AWS · Azure · GCP)" },
                { icon: "📡", text: "Monitoring, Testing & Optimization" },
                { icon: "🐳", text: "Docker, Kubernetes, Terraform, Git" },
                { icon: "📓", text: "Jupyter, PySpark, Pandas, NumPy" },
              ].map((s) => (
                <li key={s.text} className="flex items-center gap-2.5">
                  <span className="text-base">{s.icon}</span>
                  <span className="text-white/85">{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
