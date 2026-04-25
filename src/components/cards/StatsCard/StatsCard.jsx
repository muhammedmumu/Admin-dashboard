import React from 'react';
import { Card, CardContent, CardHeader, Typography } from '@mui/material';

const StatsCard = ({ title, subtitle, children }) => {
  return (
    <Card>
      <CardHeader title={title} subheader={subtitle} />
      <CardContent>
        <Typography component="div">{children}</Typography>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
