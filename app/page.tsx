"use client";

import { useMemo, useState } from "react";

type ServerKey = "food" | "instamart" | "dineout";

type Tool = {
  name: string;
  stage: string;
  description: string;
  mode: "read" | "write";
};

type Server = {
  key: ServerKey;
  name: string;
  letter: string;
  count: number;
  lane: string;
  endpoint: string;
  docsPath: string;
  journeyTitle: string;
  journeyNote: string;
  journey: string[];
  tools: Tool[];
};

const DOCS_BASE = "https://mcp.swiggy.com/builders/docs";

const servers: Record<ServerKey, Server> = {
  food: {
    key: "food",
    name: "Food",
    letter: "F",
    count: 14,
    lane: "Delivery lane",
    endpoint: "https://mcp.swiggy.com/food",
    docsPath: "food",
    journeyTitle: "From prompt to doorstep",
    journeyNote: "7-tool canonical journey · confirm before placing",
    journey: [
      "get_addresses",
      "search_restaurants",
      "get_restaurant_menu",
      "update_food_cart",
      "get_food_cart",
      "place_food_order",
      "track_food_order",
    ],
    tools: [
      {
        name: "get_addresses",
        stage: "Discover",
        description: "Get the authenticated user’s saved delivery addresses.",
        mode: "read",
      },
      {
        name: "get_restaurant_menu",
        stage: "Discover",
        description: "Browse a restaurant’s complete menu, paginated by category.",
        mode: "read",
      },
      {
        name: "search_menu",
        stage: "Discover",
        description: "Search for dishes and menu items available for delivery.",
        mode: "read",
      },
      {
        name: "search_restaurants",
        stage: "Discover",
        description: "Find delivery restaurants for the user’s chosen address.",
        mode: "read",
      },
      {
        name: "apply_food_coupon",
        stage: "Cart",
        description: "Apply a coupon or discount code to the food cart.",
        mode: "write",
      },
      {
        name: "fetch_food_coupons",
        stage: "Cart",
        description: "Get offers and coupons available for the current order.",
        mode: "read",
      },
      {
        name: "flush_food_cart",
        stage: "Cart",
        description: "Clear every item from the food delivery cart.",
        mode: "write",
      },
      {
        name: "get_food_cart",
        stage: "Cart",
        description: "Review cart items, customizations, and the bill breakdown.",
        mode: "read",
      },
      {
        name: "update_food_cart",
        stage: "Cart",
        description: "Add dishes or update quantities and customizations.",
        mode: "write",
      },
      {
        name: "place_food_order",
        stage: "Order",
        description: "Confirm and place the food delivery order.",
        mode: "write",
      },
      {
        name: "get_food_order_details",
        stage: "Track",
        description: "Get detailed information for a specific food order.",
        mode: "read",
      },
      {
        name: "get_food_orders",
        stage: "Track",
        description: "Get active food orders and their current status.",
        mode: "read",
      },
      {
        name: "track_food_order",
        stage: "Track",
        description: "Follow delivery status and progress in real time.",
        mode: "read",
      },
      {
        name: "report_error",
        stage: "Support",
        description: "Create a traceable error report for the Swiggy MCP team.",
        mode: "write",
      },
    ],
  },
  instamart: {
    key: "instamart",
    name: "Instamart",
    letter: "I",
    count: 13,
    lane: "Grocery lane",
    endpoint: "https://mcp.swiggy.com/im",
    docsPath: "instamart",
    journeyTitle: "From list to quick delivery",
    journeyNote: "6-tool grocery journey · review before checkout",
    journey: [
      "get_addresses",
      "search_products",
      "update_cart",
      "get_cart",
      "checkout",
      "track_order",
    ],
    tools: [
      {
        name: "create_address",
        stage: "Discover",
        description: "Create a new delivery address for the authenticated user.",
        mode: "write",
      },
      {
        name: "delete_address",
        stage: "Discover",
        description: "Delete one of the authenticated user’s saved addresses.",
        mode: "write",
      },
      {
        name: "get_addresses",
        stage: "Discover",
        description: "Get saved delivery addresses, ordered by recent use.",
        mode: "read",
      },
      {
        name: "search_products",
        stage: "Discover",
        description: "Search products and variants available at an address.",
        mode: "read",
      },
      {
        name: "your_go_to_items",
        stage: "Discover",
        description: "Fetch frequently or recently ordered products.",
        mode: "read",
      },
      {
        name: "clear_cart",
        stage: "Cart",
        description: "Remove every item from the Instamart cart.",
        mode: "write",
      },
      {
        name: "get_cart",
        stage: "Cart",
        description: "Review cart items and the current bill breakdown.",
        mode: "read",
      },
      {
        name: "update_cart",
        stage: "Cart",
        description: "Replace the cart with the provided products and quantities.",
        mode: "write",
      },
      {
        name: "checkout",
        stage: "Order",
        description: "Place and confirm the Instamart grocery order.",
        mode: "write",
      },
      {
        name: "get_order_details",
        stage: "Track",
        description: "Get full details for a specific Instamart order.",
        mode: "read",
      },
      {
        name: "get_orders",
        stage: "Track",
        description: "Fetch Instamart order history and past preferences.",
        mode: "read",
      },
      {
        name: "track_order",
        stage: "Track",
        description: "Track an Instamart order’s status in real time.",
        mode: "read",
      },
      {
        name: "report_error",
        stage: "Support",
        description: "Create a traceable error report for the Swiggy MCP team.",
        mode: "write",
      },
    ],
  },
  dineout: {
    key: "dineout",
    name: "Dineout",
    letter: "D",
    count: 8,
    lane: "Booking lane",
    endpoint: "https://mcp.swiggy.com/dineout",
    docsPath: "dineout",
    journeyTitle: "From idea to reserved table",
    journeyNote: "6-tool reservation journey · confirm the slot",
    journey: [
      "get_saved_locations",
      "search_restaurants_dineout",
      "get_restaurant_details",
      "get_available_slots",
      "book_table",
      "get_booking_status",
    ],
    tools: [
      {
        name: "get_restaurant_details",
        stage: "Find",
        description: "Get ratings, deals, timings, and address for a restaurant.",
        mode: "read",
      },
      {
        name: "get_saved_locations",
        stage: "Find",
        description: "Get saved locations to use for restaurant discovery.",
        mode: "read",
      },
      {
        name: "search_restaurants_dineout",
        stage: "Find",
        description: "Search restaurants for dining out and table reservations.",
        mode: "read",
      },
      {
        name: "book_table",
        stage: "Reserve",
        description: "Book a free table reservation for a selected time slot.",
        mode: "write",
      },
      {
        name: "create_cart",
        stage: "Reserve",
        description: "Create a Dineout cart for a table booking or bill payment.",
        mode: "write",
      },
      {
        name: "get_available_slots",
        stage: "Reserve",
        description: "Check restaurant availability across up to seven days.",
        mode: "read",
      },
      {
        name: "get_booking_status",
        stage: "Manage",
        description: "Get the current status and details of a Dineout booking.",
        mode: "read",
      },
      {
        name: "report_error",
        stage: "Support",
        description: "Create a traceable error report for the Swiggy MCP team.",
        mode: "write",
      },
    ],
  },
};

const serverOrder: ServerKey[] = ["food", "instamart", "dineout"];

function toolReference(server: Server, toolName: string) {
  return `${DOCS_BASE}/reference/${server.docsPath}/${toolName}`;
}

export default function Home() {
  const [activeKey, setActiveKey] = useState<ServerKey>("food");
  const [query, setQuery] = useState("");
  const [selectedToolName, setSelectedToolName] =
    useState("search_restaurants");
  const [copied, setCopied] = useState(false);

  const activeServer = servers[activeKey];

  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return activeServer.tools;

    return activeServer.tools.filter((tool) =>
      [tool.name, tool.stage, tool.description, tool.mode]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [activeServer, query]);

  const selectedTool =
    activeServer.tools.find((tool) => tool.name === selectedToolName) ??
    filteredTools[0] ??
    activeServer.tools[0];

  function selectServer(key: ServerKey) {
    const next = servers[key];
    setActiveKey(key);
    setQuery("");
    setSelectedToolName(next.journey[1] ?? next.tools[0].name);
    setCopied(false);
  }

  async function copyEndpoint() {
    await navigator.clipboard.writeText(activeServer.endpoint);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <main className={`app theme-${activeKey}`}>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Swiggy MCP Explorer home">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>Swiggy MCP Explorer</span>
        </a>
        <div className="top-actions">
          <span className="safe-pill">
            <span aria-hidden="true" />
            Safe explorer · no tool calls
          </span>
          <a
            className="docs-link"
            href={`${DOCS_BASE}/reference`}
            target="_blank"
            rel="noreferrer"
          >
            Read the docs <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div className="workspace" id="top">
        <aside className="left-rail" aria-label="Swiggy MCP tool directory">
          <section className="hero">
            <p className="eyebrow">MCP network map</p>
            <h1>
              Explore
              <br />
              Swiggy MCP
            </h1>
            <p>
              <strong>35 documented tools</strong> across Food, Instamart &amp;
              Dineout.
            </p>
          </section>

          <nav className="server-selectors" aria-label="Choose an MCP server">
            {serverOrder.map((key) => {
              const server = servers[key];
              const active = key === activeKey;
              return (
                <button
                  className={`server-card server-${key}${active ? " is-active" : ""}`}
                  type="button"
                  key={key}
                  aria-pressed={active}
                  onClick={() => selectServer(key)}
                >
                  <span className="server-number">{server.count}</span>
                  <span className="server-name">{server.name}</span>
                  <span className="server-mode">
                    {active ? "Selected lane" : server.lane}
                  </span>
                </button>
              );
            })}
          </nav>

          <section className="directory" aria-labelledby="directory-title">
            <div className="directory-head">
              <div>
                <p>Tool directory</p>
                <h2 id="directory-title">{activeServer.name}</h2>
              </div>
              <span>
                {filteredTools.length} of {activeServer.count} stops
              </span>
            </div>

            <label className="search-field">
              <span className="search-icon" aria-hidden="true" />
              <span className="sr-only">Search {activeServer.name} tools</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tools, stages or intent…"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  Clear
                </button>
              ) : null}
            </label>

            <div className="tool-list">
              {filteredTools.map((tool, index) => {
                const selected = tool.name === selectedTool.name;
                return (
                  <button
                    className={`tool-row${selected ? " is-selected" : ""}`}
                    type="button"
                    key={tool.name}
                    aria-pressed={selected}
                    onClick={() => setSelectedToolName(tool.name)}
                  >
                    <span className="tool-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="tool-copy">
                      <code>{tool.name}</code>
                      <span>{tool.description}</span>
                    </span>
                    <span className={`method method-${tool.mode}`}>
                      {tool.mode}
                    </span>
                  </button>
                );
              })}
              {filteredTools.length === 0 ? (
                <div className="empty-state">
                  No tools match “{query}”.
                  <button type="button" onClick={() => setQuery("")}>
                    Show all {activeServer.name} tools
                  </button>
                </div>
              ) : null}
            </div>
          </section>
        </aside>

        <section className="right-rail" aria-label="Journey and tool details">
          <article className="journey-card">
            <header className="journey-head">
              <div>
                <span className="route-kicker">
                  <span aria-hidden="true" />
                  {activeServer.name} lane · {activeServer.letter}01
                </span>
                <h2>{activeServer.journeyTitle}</h2>
              </div>
              <div className="map-legend" aria-label="Server legend">
                {serverOrder.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={key === activeKey ? "is-active" : ""}
                    data-server={key}
                    onClick={() => selectServer(key)}
                  >
                    <span aria-hidden="true" />
                    {servers[key].name}
                  </button>
                ))}
              </div>
            </header>

            <section
              className="featured-route"
              aria-labelledby="featured-route-title"
            >
              <div className="route-meta">
                <strong id="featured-route-title">
                  Canonical {activeServer.name.toLowerCase()} journey
                </strong>
                <span>{activeServer.journeyNote}</span>
              </div>
              <div
                className={`station-row station-count-${activeServer.journey.length}`}
              >
                {activeServer.journey.map((toolName, index) => {
                  const tool = activeServer.tools.find(
                    (candidate) => candidate.name === toolName,
                  );
                  return (
                    <button
                      type="button"
                      className={`station${selectedTool.name === toolName ? " is-selected" : ""}`}
                      key={toolName}
                      onClick={() => setSelectedToolName(toolName)}
                    >
                      <span className="station-dot" aria-hidden="true" />
                      <code>{toolName}</code>
                      <small>{tool?.stage ?? `Step ${index + 1}`}</small>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="tool-focus" aria-live="polite">
              <div className="focus-topline">
                <span>Tool focus</span>
                <span className={`method method-${selectedTool.mode}`}>
                  {selectedTool.mode}
                </span>
              </div>
              <div className="focus-content">
                <div>
                  <code>{selectedTool.name}</code>
                  <p>{selectedTool.description}</p>
                </div>
                <div className="focus-actions">
                  <span>{selectedTool.stage}</span>
                  <a
                    href={toolReference(activeServer, selectedTool.name)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open reference <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </section>

            <p className="transfer-label">
              <span>Transfer to another server lane</span>
            </p>

            <div className="mini-routes">
              {serverOrder
                .filter((key) => key !== activeKey)
                .map((key) => {
                  const server = servers[key];
                  const stops = server.journey.slice(0, 5);
                  return (
                    <button
                      className="mini-route"
                      data-server={key}
                      type="button"
                      key={key}
                      onClick={() => selectServer(key)}
                    >
                      <span className="mini-route-name">
                        <span>{server.letter}</span>
                        {server.name}
                      </span>
                      <span
                        className={`mini-stations mini-count-${stops.length}`}
                      >
                        {stops.map((toolName) => (
                          <span key={toolName}>
                            <i aria-hidden="true" />
                            <code>{toolName}</code>
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
            </div>
          </article>

          <div className="connection-panel">
            <section className="endpoint-card">
              <span className="card-label">Connection map</span>
              <h3>Three endpoints, one standard</h3>
              <div className="endpoint-list">
                {serverOrder.map((key) => {
                  const server = servers[key];
                  return (
                    <button
                      className={key === activeKey ? "is-active" : ""}
                      type="button"
                      key={key}
                      onClick={() => selectServer(key)}
                    >
                      <strong data-server={key}>
                        <span aria-hidden="true" />
                        {server.name}
                      </strong>
                      <code>{server.endpoint}</code>
                      <em>{server.count} tools</em>
                    </button>
                  );
                })}
              </div>
              <button
                className="copy-endpoint"
                type="button"
                onClick={copyEndpoint}
              >
                {copied ? "Endpoint copied" : `Copy ${activeServer.name} endpoint`}
              </button>
            </section>

            <section className="auth-card">
              <span className="card-label">Shared auth contract</span>
              <h3>
                OAuth 2.1
                <br />
                with PKCE
              </h3>
              <p>
                Authentication travels with the MCP session—never inside tool
                arguments.
              </p>
              <div>
                <span>Streamable HTTP</span>
                <span>Bearer session</span>
                <span>No static API key</span>
              </div>
              <a
                href={`${DOCS_BASE}/start/authenticate`}
                target="_blank"
                rel="noreferrer"
              >
                Explore authentication <span aria-hidden="true">↗</span>
              </a>
            </section>
          </div>

          <footer>
            <p>
              Catalogue, stages, and journeys verified against the official{" "}
              <a
                href={`${DOCS_BASE}/reference`}
                target="_blank"
                rel="noreferrer"
              >
                Swiggy Builders Club reference
              </a>
              .
            </p>
            <span>This explorer never connects to your Swiggy account.</span>
          </footer>
        </section>
      </div>
    </main>
  );
}
