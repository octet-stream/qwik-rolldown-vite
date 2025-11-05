import { component$, Slot, useStyles$ } from "@builder.io/qwik";
import { routeLoader$, RequestHandler } from "@builder.io/qwik-city";

import {orm} from "../server/db/orm"

import Header from "../components/starter/header/header";
import Footer from "../components/starter/footer/footer";

import styles from "./styles.css?inline";

export const onRequest: RequestHandler = () => {
  console.log(Object.values(orm.getMetadata().getAll())[0].properties)
}

export const useServerTimeLoader = routeLoader$(() => {
  return {
    date: new Date().toISOString(),
  };
});

export default component$(() => {
  useStyles$(styles);
  return (
    <>
      <Header />
      <main>
        <Slot />
      </main>
      <Footer />
    </>
  );
});
