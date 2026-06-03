import MeetupList from "../components/meetups/MeetupList";
import Head from "next/head";
import { Fragment } from "react";
import { MongoClient } from "mongodb";

function HomePage(props) {
    return <Fragment>
        <Head>
            <title>React Meetups</title>
            <meta
                name="description"
                content="Browse a huge list of highly active React meetups!"
            />
        </Head>
        <MeetupList meetups={props.meetups} />;
    </Fragment>
}

export async function getStaticProps() {
    // fetch data from an API
    const client = await MongoClient.connect("mongodb+srv://Hao:18002929331Zh@cluster0.bv1ezwy.mongodb.net/?appName=meetups")
    const db = client.db();
    const meetupsCollection = db.collection('meetups');

    const meetups = await meetupsCollection.find().toArray();

    client.close();

    return {
        props: {
            meetups: meetups.map(meetup => ({
                title: meetup.title,
                image: meetup.image,
                address: meetup.address,
                description: meetup.description,
                id: meetup._id.toString()
            }))
        },
        revalidate: 10
    };
}

export default HomePage;