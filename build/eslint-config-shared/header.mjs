// SPDX-License-Identifier: Unlicense

import header from "@tony.ganchev/eslint-plugin-header";
import yml from "eslint-plugin-yml";

// The plugin strips only the comment marker ("//" or "#") from a line
// comment, so the pattern keeps its leading space.  Accepts any of the
// licenses used in this repo.  No template is provided on purpose: a
// missing header is not auto-fixed, so a human must choose the license.
const spdxPattern = /^ SPDX-License-Identifier: (?:Unlicense|GPL-3\.0-or-later|LGPL-3\.0-or-later|AGPL-3\.0-or-later)$/;

// Require a blank line after the header.
const headerRule = [
    "error",
    {
        header: {
            commentType: "line",
            lines: [spdxPattern],
        },
        trailingEmptyLines: { minimum: 2 },
    },
];

export const headerConfigs = [
    {
        plugins: { "@tony.ganchev": header },
        rules: {
            "@tony.ganchev/header": headerRule,
        },
    },
    {
        files: ["**/*.yml", "**/*.yaml"],
        plugins: { "@tony.ganchev": header, yml },
        language: "yml/yaml",
        rules: {
            "@tony.ganchev/header": headerRule,
        },
    },
];
