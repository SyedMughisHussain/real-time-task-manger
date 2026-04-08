import { Button, Stack, Typography } from "@mui/material";

export function SignInPage() {
  return (
    <Stack spacing={2}>
      {/* contained */}
      <Button variant="contained" color="primary">
        Primary
      </Button>
      <Button variant="contained" color="secondary">
        Secondary
      </Button>
      <Button variant="contained" color="success">
        Success
      </Button>
      <Button variant="contained" color="error">
        Error
      </Button>
      <Button variant="contained" color="warning">
        Warning
      </Button>
      <Button variant="contained" color="info">
        Info
      </Button>

      {/* outlined */}
      <Button variant="outlined" color="primary">
        Primary
      </Button>
      <Button variant="outlined" color="secondary">
        Secondary
      </Button>
      <Button variant="outlined" color="success">
        Success
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>

      {/* text */}
      <Button variant="text" color="primary">
        Primary
      </Button>
      <Button variant="text" color="secondary">
        Secondary
      </Button>
      <Button variant="text" color="error">
        Error
      </Button>

      <Typography variant="h3">Hello World</Typography>
      <Typography variant="h3" color="primary">
        Hello World
      </Typography>
    </Stack>
  );
}
