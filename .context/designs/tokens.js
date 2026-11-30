(window.BABUL ||= {}).tokens = {
  "color": {
    "$description": "The palette holds every colour once. Every other colour is a role; screens paint with roles, never the palette.",
    "palette": {
      "white": {
        "$type": "color",
        "$value": "#ffffff"
      },
      "grey": {
        "50": {
          "$type": "color",
          "$value": "#faf8f5"
        },
        "100": {
          "$type": "color",
          "$value": "#f4f1ec"
        },
        "150": {
          "$type": "color",
          "$value": "#ebe6df"
        },
        "250": {
          "$type": "color",
          "$value": "#ddd6cc"
        },
        "300": {
          "$type": "color",
          "$value": "#cfc6ba"
        },
        "450": {
          "$type": "color",
          "$value": "#968c80"
        },
        "650": {
          "$type": "color",
          "$value": "#5e5650"
        },
        "850": {
          "$type": "color",
          "$value": "#2a2420"
        },
        "950": {
          "$type": "color",
          "$value": "#14110f"
        }
      },
      "tomato": {
        "50": {
          "$type": "color",
          "$value": "#fdf0ec"
        },
        "100": {
          "$type": "color",
          "$value": "#fadcd2"
        },
        "300": {
          "$type": "color",
          "$value": "#f19a80"
        },
        "500": {
          "$type": "color",
          "$value": "#e0553a"
        },
        "600": {
          "$type": "color",
          "$value": "#c8432a"
        },
        "700": {
          "$type": "color",
          "$value": "#a5341f"
        },
        "900": {
          "$type": "color",
          "$value": "#5c1d10"
        }
      },
      "amber": {
        "50": {
          "$type": "color",
          "$value": "#fdf6e3"
        },
        "400": {
          "$type": "color",
          "$value": "#e0a21b"
        },
        "700": {
          "$type": "color",
          "$value": "#8a5d05"
        },
        "600": {
          "$type": "color",
          "$value": "#b27a0c"
        }
      },
      "green": {
        "50": {
          "$type": "color",
          "$value": "#eaf6ee"
        },
        "500": {
          "$type": "color",
          "$value": "#2f9a5a"
        },
        "700": {
          "$type": "color",
          "$value": "#1d6b3d"
        }
      },
      "blue": {
        "50": {
          "$type": "color",
          "$value": "#ebf2fd"
        },
        "500": {
          "$type": "color",
          "$value": "#3a76d8"
        },
        "700": {
          "$type": "color",
          "$value": "#22509c"
        }
      },
      "violet": {
        "50": {
          "$type": "color",
          "$value": "#f2edfc"
        },
        "500": {
          "$type": "color",
          "$value": "#7a52d1"
        },
        "700": {
          "$type": "color",
          "$value": "#55349a"
        }
      },
      "red": {
        "50": {
          "$type": "color",
          "$value": "#fdecec"
        },
        "500": {
          "$type": "color",
          "$value": "#d64545"
        },
        "700": {
          "$type": "color",
          "$value": "#9c2b2b"
        }
      },
      "sand": {
        "50": {
          "$type": "color",
          "$value": "#f8f1e4"
        },
        "600": {
          "$type": "color",
          "$value": "#9a7330"
        }
      },
      "orange": {
        "50": {
          "$type": "color",
          "$value": "#fdeee0"
        },
        "600": {
          "$type": "color",
          "$value": "#c2621b"
        }
      },
      "leaf": {
        "50": {
          "$type": "color",
          "$value": "#ecf5e6"
        },
        "600": {
          "$type": "color",
          "$value": "#4b8a2e"
        }
      },
      "pink": {
        "50": {
          "$type": "color",
          "$value": "#fcecf2"
        },
        "600": {
          "$type": "color",
          "$value": "#b8406e"
        }
      },
      "brown": {
        "50": {
          "$type": "color",
          "$value": "#f3ebe4"
        },
        "600": {
          "$type": "color",
          "$value": "#7a5136"
        }
      },
      "sky": {
        "50": {
          "$type": "color",
          "$value": "#e8f4f8"
        },
        "600": {
          "$type": "color",
          "$value": "#2f7f9e"
        }
      }
    },
    "brand": {
      "50": {
        "$type": "color",
        "$value": "{color.palette.tomato.50}"
      },
      "100": {
        "$type": "color",
        "$value": "{color.palette.tomato.100}"
      },
      "300": {
        "$type": "color",
        "$value": "{color.palette.tomato.300}"
      },
      "500": {
        "$type": "color",
        "$value": "{color.palette.tomato.500}"
      },
      "600": {
        "$type": "color",
        "$value": "{color.palette.tomato.600}"
      },
      "700": {
        "$type": "color",
        "$value": "{color.palette.tomato.700}"
      },
      "900": {
        "$type": "color",
        "$value": "{color.palette.tomato.900}"
      }
    },
    "ink": {
      "DEFAULT": {
        "$type": "color",
        "$value": "{color.palette.grey.850}"
      },
      "2": {
        "$type": "color",
        "$value": "{color.palette.grey.650}"
      },
      "3": {
        "$type": "color",
        "$value": "{color.palette.grey.450}"
      },
      "inverse": {
        "$type": "color",
        "$value": "{color.palette.white}"
      }
    },
    "page": {
      "$type": "color",
      "$value": "{color.palette.grey.100}"
    },
    "frame": {
      "$type": "color",
      "$value": "{color.palette.grey.100}"
    },
    "surface": {
      "$type": "color",
      "$value": "{color.palette.white}"
    },
    "muted": {
      "$type": "color",
      "$value": "{color.palette.grey.50}"
    },
    "sunken": {
      "$type": "color",
      "$value": "{color.palette.grey.150}"
    },
    "line": {
      "DEFAULT": {
        "$type": "color",
        "$value": "{color.palette.grey.250}"
      },
      "strong": {
        "$type": "color",
        "$value": "{color.palette.grey.300}"
      }
    },
    "success": {
      "DEFAULT": {
        "$type": "color",
        "$value": "{color.palette.green.500}"
      },
      "bg": {
        "$type": "color",
        "$value": "{color.palette.green.50}"
      },
      "fg": {
        "$type": "color",
        "$value": "{color.palette.green.700}"
      }
    },
    "danger": {
      "DEFAULT": {
        "$type": "color",
        "$value": "{color.palette.red.500}"
      },
      "bg": {
        "$type": "color",
        "$value": "{color.palette.red.50}"
      },
      "fg": {
        "$type": "color",
        "$value": "{color.palette.red.700}"
      }
    },
    "scrim": {
      "$type": "color",
      "$value": "{color.palette.grey.950}"
    },
    "src": {
      "$description": "RESERVED: where an ingredient came from. caption = written in the post, spoken = said in the video, screen = shown as on-screen text, guessed = only seen or inferred and needs the cook's check. Never used for status or decoration.",
      "caption": {
        "DEFAULT": {
          "$type": "color",
          "$value": "{color.palette.grey.650}"
        },
        "bg": {
          "$type": "color",
          "$value": "{color.palette.grey.150}"
        }
      },
      "spoken": {
        "DEFAULT": {
          "$type": "color",
          "$value": "{color.palette.blue.700}"
        },
        "bg": {
          "$type": "color",
          "$value": "{color.palette.blue.50}"
        }
      },
      "screen": {
        "DEFAULT": {
          "$type": "color",
          "$value": "{color.palette.violet.700}"
        },
        "bg": {
          "$type": "color",
          "$value": "{color.palette.violet.50}"
        }
      },
      "guessed": {
        "DEFAULT": {
          "$type": "color",
          "$value": "{color.palette.amber.700}"
        },
        "bg": {
          "$type": "color",
          "$value": "{color.palette.amber.50}"
        },
        "line": {
          "$type": "color",
          "$value": "{color.palette.amber.400}"
        }
      }
    },
    "ing": {
      "$description": "The tint behind an ingredient's or dish's icon tile, by kind. Decoration that helps scanning; carries no status.",
      "grain": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.sand.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.sand.600}"
        }
      },
      "veg": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.leaf.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.leaf.600}"
        }
      },
      "herb": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.green.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.green.700}"
        }
      },
      "spice": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.orange.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.orange.600}"
        }
      },
      "liquid": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.sky.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.sky.600}"
        }
      },
      "dairy": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.blue.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.blue.700}"
        }
      },
      "nut": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.brown.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.brown.600}"
        }
      },
      "sweet": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.pink.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.pink.600}"
        }
      },
      "fruit": {
        "bg": {
          "$type": "color",
          "$value": "{color.palette.amber.50}"
        },
        "fg": {
          "$type": "color",
          "$value": "{color.palette.amber.600}"
        }
      }
    }
  },
  "typography": {
    "2xs": {
      "$type": "typography",
      "$value": {
        "fontFamily": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
        "fontSize": "10.5px",
        "fontWeight": 500,
        "lineHeight": 1.3
      }
    },
    "xs": {
      "$type": "typography",
      "$value": {
        "fontFamily": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
        "fontSize": "12px",
        "fontWeight": 400,
        "lineHeight": 1.4
      }
    },
    "sm": {
      "$type": "typography",
      "$value": {
        "fontFamily": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
        "fontSize": "13.5px",
        "fontWeight": 400,
        "lineHeight": 1.45
      }
    },
    "base": {
      "$type": "typography",
      "$value": {
        "fontFamily": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
        "fontSize": "15px",
        "fontWeight": 400,
        "lineHeight": 1.5
      }
    },
    "lg": {
      "$type": "typography",
      "$value": {
        "fontFamily": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
        "fontSize": "17px",
        "fontWeight": 600,
        "lineHeight": 1.35
      }
    },
    "xl": {
      "$type": "typography",
      "$value": {
        "fontFamily": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
        "fontSize": "20px",
        "fontWeight": 700,
        "lineHeight": 1.25
      }
    },
    "2xl": {
      "$type": "typography",
      "$value": {
        "fontFamily": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
        "fontSize": "26px",
        "fontWeight": 800,
        "lineHeight": 1.15,
        "letterSpacing": "-0.01em"
      }
    },
    "label": {
      "$type": "typography",
      "$value": {
        "fontFamily": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
        "fontSize": "11px",
        "fontWeight": 700,
        "lineHeight": 1.2,
        "letterSpacing": "0.08em"
      }
    }
  },
  "spacing": {
    "0": {
      "$type": "dimension",
      "$value": "0px"
    },
    "px": {
      "$type": "dimension",
      "$value": "1px"
    },
    "0.5": {
      "$type": "dimension",
      "$value": "2px"
    },
    "1": {
      "$type": "dimension",
      "$value": "4px"
    },
    "1.5": {
      "$type": "dimension",
      "$value": "6px"
    },
    "2": {
      "$type": "dimension",
      "$value": "8px"
    },
    "2.5": {
      "$type": "dimension",
      "$value": "10px"
    },
    "3": {
      "$type": "dimension",
      "$value": "12px"
    },
    "3.5": {
      "$type": "dimension",
      "$value": "14px"
    },
    "4": {
      "$type": "dimension",
      "$value": "16px"
    },
    "5": {
      "$type": "dimension",
      "$value": "20px"
    },
    "6": {
      "$type": "dimension",
      "$value": "24px"
    },
    "8": {
      "$type": "dimension",
      "$value": "32px"
    },
    "10": {
      "$type": "dimension",
      "$value": "40px"
    },
    "12": {
      "$type": "dimension",
      "$value": "48px"
    },
    "16": {
      "$type": "dimension",
      "$value": "64px"
    }
  },
  "radius": {
    "sm": {
      "$type": "dimension",
      "$value": "8px"
    },
    "DEFAULT": {
      "$type": "dimension",
      "$value": "12px"
    },
    "lg": {
      "$type": "dimension",
      "$value": "16px"
    },
    "xl": {
      "$type": "dimension",
      "$value": "20px"
    },
    "pill": {
      "$type": "dimension",
      "$value": "999px"
    }
  },
  "shadow": {
    "sm": {
      "$type": "shadow",
      "$value": "0 1px 2px rgb(42 36 32 / 0.06)"
    },
    "DEFAULT": {
      "$type": "shadow",
      "$value": "0 4px 14px rgb(42 36 32 / 0.08)"
    },
    "lg": {
      "$type": "shadow",
      "$value": "0 14px 34px -10px rgb(42 36 32 / 0.22)"
    },
    "fab": {
      "$type": "shadow",
      "$value": "0 8px 20px -6px rgb(200 67 42 / 0.55)"
    }
  }
};
