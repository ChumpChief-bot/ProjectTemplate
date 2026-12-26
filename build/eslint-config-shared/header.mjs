// SPDX-License-Identifier: Unlicense

import header from "@tony.ganchev/eslint-plugin-header";

export const headerConfigs = [
    {
        plugins: { "@tony.ganchev": header },
        rules: {
            "@tony.ganchev/header": [
                "error",
                {
                    header: {
                        commentType: "line",
                        // The plugin only strips the leading "//" from a line
                        // comment, so the pattern keeps its leading space.
                        // Accepts any of the licenses used in this repo.
                        // No template is provided on purpose: a missing header
                        // is not auto-fixed, so a human must choose the license.
                        lines: [/^ SPDX-License-Identifier: (?:Unlicense|GPL-3\.0-or-later|LGPL-3\.0-or-later|AGPL-3\.0-or-later)$/],
                    },
                    // Require a blank line after the header.
                    trailingEmptyLines: { minimum: 2 },
                },
            ],
        },
    },
];
